// Server-side waitlist signup.
// - Verifies Cloudflare Turnstile token (if TURNSTILE_SECRET_KEY is set)
// - Per-IP and per-email rate limits via an in-memory bucket (best-effort)
// - Normalizes email and silently collapses duplicates
// - Always returns a generic success response
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createServiceClient } from "../_shared/supabase.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_ROLES = new Set(["buyer", "seller", "agent", "pro"]);
const ALLOWED_TIERS = new Set(["free", "premium", "professional", "team"]);
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const RATE_MAX_PER_IP = 5;
const buckets = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const arr = (buckets.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (arr.length >= RATE_MAX_PER_IP) {
    buckets.set(key, arr);
    return true;
  }
  arr.push(now);
  buckets.set(key, arr);
  return false;
}

async function verifyTurnstile(token: string | null, ip: string | null): Promise<boolean> {
  const secret = Deno.env.get("TURNSTILE_SECRET_KEY");
  if (!secret) {
    // Turnstile not yet configured. Allow but log so the user remembers to add it.
    console.warn("waitlist-signup: TURNSTILE_SECRET_KEY not set; skipping captcha verification");
    return true;
  }
  if (!token) return false;
  try {
    const form = new FormData();
    form.append("secret", secret);
    form.append("response", token);
    if (ip) form.append("remoteip", ip);
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
    });
    const j = await r.json();
    return j?.success === true;
  } catch {
    return false;
  }
}

const REPLY_TO = "throuly <info@throuly.com>";

// The welcome email, written for what the person picked in the popup.
// No role (the newsletter form) gets the general version.
type Copy = { subject: string; before: string[]; points: string[]; after: string[] };
const COPY: Record<string, Copy> = {
  buyer: {
    subject: "Welcome to throuly",
    before: [
      "Welcome to throuly! We’re excited to have you here.",
      "Buying a home should be exciting, not overwhelming. You should be able to explore your options, understand what you can afford and make confident decisions without sacrificing your privacy.",
      "That’s why we’re building throuly.",
    ],
    points: [
      "Search for homes based on what you can actually afford.",
      "Understand your monthly payments and upfront costs before making an offer.",
      "Explore homes without having your personal information shared or sold.",
      "Manage your homebuying journey in one place and connect with an agent when you choose.",
    ],
    after: [
      "We’re launching soon in New York City, and as a member of our waitlist, you’ll be among the first to experience throuly.",
      "Until then, your information stays yours.",
      "We can’t wait to welcome you in.",
    ],
  },
  seller: {
    subject: "Welcome to throuly",
    before: [
      "Welcome to throuly! We’re excited to have you on board.",
      "Selling your home is a big decision, but the process shouldn’t be complicated, expensive or filled with uncertainty.",
      "We’re building throuly to give you greater control over how you sell your home.",
    ],
    points: [
      "List your home and connect with serious, financially prepared buyers.",
      "Compare offers and understand how much you could walk away with.",
      "Manage your entire selling journey in one place.",
      "Access transparent pricing and connect with real estate professionals when you need them.",
    ],
    after: [
      "We’re launching soon in New York City, and you’ll be among the first to experience a new way to sell your home.",
      "Your home. Your decisions. Your terms.",
      "We’re excited to be part of your journey.",
    ],
  },
  agent: {
    subject: "Welcome to throuly",
    before: [
      "Welcome to throuly! We’re excited to have you join us.",
      "As a real estate professional, your time should be spent building relationships, guiding clients and closing deals, not juggling multiple platforms or chasing paperwork.",
      "We’re building throuly to simplify the way you work.",
    ],
    points: [
      "Manage clients, listings, showings, offers and transactions in one place.",
      "Give your clients greater visibility into their real estate journey.",
      "Connect with buyers and sellers who are ready to take the next step.",
      "Reduce administrative work and focus on what you do best.",
    ],
    after: [
      "We’re launching soon in New York City, and you’ll be among the first real estate agents to experience throuly.",
      "As we get closer to launch, we’ll reach out with more information about onboarding and verification.",
      "Together, we can build a better real estate experience.",
    ],
  },
  pro: {
    subject: "Welcome to throuly",
    before: [
      "Welcome to throuly! We’re excited to have you here.",
      "Real estate transactions rely on skilled professionals like you. Finding new clients, coordinating services and managing payments should be simpler.",
      "We’re building throuly to bring these opportunities directly to you.",
    ],
    points: [
      "Connect with clients who need your professional services during real estate transactions.",
      "Receive bookings for inspections, repairs and other home services.",
      "Manage quotes, reports and client communication in one place.",
      "Receive payments through a streamlined process.",
    ],
    after: [
      "We’re launching soon in New York City, and you’ll be among the first professionals invited to join our platform.",
      "As we approach launch, we’ll reach out with more information about onboarding and professional verification.",
      "We look forward to growing with you.",
    ],
  },
  default: {
    subject: "Welcome to throuly",
    before: [
      "Welcome to throuly! We’re excited to have you here.",
      "We’re building throuly so you can search, sell or represent from one place, without handing out your information.",
    ],
    points: [],
    after: [
      "We’re launching soon in New York City, and you’ll be among the first to experience throuly.",
      "We can’t wait to welcome you in.",
    ],
  },
};

// Words of letters (any language) joined by spaces, hyphens or apostrophes; a period only ends a
// word ("J.", "Jr."), so no domains or emails. At most 40 characters.
const NAME_RE = /^\p{L}[\p{L}\p{M}]*\.?(?:[ '\u2019-]\p{L}[\p{L}\p{M}]*\.?)*$/u;
const SAFE_NAME = { test: (n: string) => n.length <= 40 && NAME_RE.test(n) };

// Share code: 8 characters, no look-alikes (0/O, 1/I/L).
const REF_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
function newRefCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(bytes, (b) => REF_ALPHABET[b % REF_ALPHABET.length]).join("");
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const ASSETS = "https://bruexgxnmuquaqsgezhb.supabase.co/storage/v1/object/public/email-assets";
const LOGO_URL = `${ASSETS}/throuly-wordmark.png`;
const BANNER_URL = `${ASSETS}/welcome-banner.png`;
const WAVE_URL = `${ASSETS}/wave.png`;
const ROLE_TAG: Record<string, string> = { buyer: "Homebuyer waitlist", seller: "Home seller waitlist", agent: "Agent waitlist", pro: "Home pro waitlist" };

// Queues the welcome email; the email-queue function sends it via Resend.
// Layout is table-based with inline styles so it holds up in Gmail and Outlook. The <style> block only
// adds a gentle fade-in (Apple Mail, iOS Mail) and phone padding; clients that drop it lose nothing.
async function sendConfirmation(svc: ReturnType<typeof createServiceClient>, to: string, id: string, role: string | null, firstName: string | null, refCode: string) {
  const c = COPY[role ?? ""] ?? COPY.default;
  const greeting = firstName && SAFE_NAME.test(firstName) ? `Hi ${firstName},` : "Hi there,";
  const lead = "With throuly, you’ll be able to:";
  const shareUrl = `https://throuly.com/?ref=${refCode}`;
  const share = "Know someone buying or selling? Share your link:";
  const footer = "You’re getting this because you joined the throuly waitlist. Reply to this email with any questions, or to leave the list.";
  const text = [
    greeting, "",
    ...c.before.flatMap((l) => [l, ""]),
    ...(c.points.length ? [lead, ...c.points.map((p) => `- ${p}`), ""] : []),
    ...c.after.flatMap((l) => [l, ""]),
    "The throuly Team", "Real estate on your terms", "", "throuly.com", "",
    `${share} ${shareUrl}`, "", footer,
  ].join("\n");

  const F = "font-family:'DM Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
  const P = `${F};font-size:16px;line-height:26px;color:#3b4058;margin:0 0 18px`;
  const para = (l: string, cls = "fade d2") => `<p class="${cls}" style="${P}">${esc(l)}</p>`;
  const tag = ROLE_TAG[role ?? ""];
  const check = `<td width="32" valign="top" style="padding:2px 0 0"><div style="width:22px;height:22px;border-radius:11px;background:#efedfb;color:#5b4bc4;${F};font-size:13px;line-height:22px;text-align:center;font-weight:700">&#10003;</div></td>`;
  const list = c.points.length
    ? `<p class="fade d3" style="${P};color:#000929;font-weight:600">${esc(lead)}</p>
<table role="presentation" class="fade d3" cellpadding="0" cellspacing="0" width="100%" style="margin:0 0 22px;background:#f7f7fc;border-radius:14px"><tr><td style="padding:18px 20px 6px">
${c.points.map((p) => `<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin:0 0 12px"><tr>${check}<td style="${F};font-size:15px;line-height:24px;color:#000929">${esc(p)}</td></tr></table>`).join("")}
</td></tr></table>`
    : "";

  const eyebrow = (tag ?? "Waitlist confirmation").toUpperCase();
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light">
<title>Welcome to throuly</title>
<style>
@media (prefers-reduced-motion: no-preference) {
  @keyframes rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
  @keyframes pop { from { opacity: 0; transform: scale(.97); } to { opacity: 1; transform: none; } }
  .fade { animation: rise 700ms cubic-bezier(.2,.7,.2,1) both; }
  .pop { animation: pop 900ms cubic-bezier(.2,.7,.2,1) both; animation-delay: 200ms; }
  .d1 { animation-delay: 80ms; } .d2 { animation-delay: 360ms; } .d3 { animation-delay: 500ms; } .d4 { animation-delay: 640ms; }
}
@media (max-width: 620px) { .px { padding-left: 22px !important; padding-right: 22px !important; } .h1 { font-size: 27px !important; line-height: 35px !important; } }
</style></head>
<body style="margin:0;padding:0;background:#f3f4f8">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(c.before[1] ?? c.before[0])}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f8"><tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #e5e6ea">
<tr><td class="px" align="center" style="padding:36px 40px 0"><img src="${LOGO_URL}" width="112" height="38" alt="throuly" style="display:block;border:0;width:112px;height:auto;margin:0 auto"></td></tr>
<tr><td class="px" align="center" style="padding:28px 40px 0;text-align:center">
<p class="fade d1" style="${F};font-size:12px;line-height:16px;font-weight:700;letter-spacing:1.4px;color:#5b4bc4;margin:0 0 12px">${esc(eyebrow)}</p>
<h1 class="fade d1 h1" style="${F};font-size:34px;line-height:42px;letter-spacing:-0.8px;color:#000929;font-weight:700;margin:0 0 28px">You’re on the list, and we’re so glad you’re here.</h1>
</td></tr>
<tr><td class="px" style="padding:0 40px"><img class="pop" src="${BANNER_URL}" width="520" alt="throuly brings buyers, sellers, agents and home pros together" style="display:block;border:0;width:100%;max-width:520px;height:auto;border-radius:14px;background:#000929"></td></tr>
<tr><td class="px" style="padding:32px 40px 0">
${para(greeting)}${c.before.map((l) => para(l)).join("")}
${list}
${c.after.map((l) => para(l, "fade d4")).join("")}
<table role="presentation" class="fade d4" cellpadding="0" cellspacing="0" style="margin:10px 0 30px"><tr><td style="border-radius:8px;background:#4f3fc0"><a href="https://throuly.com" style="display:inline-block;padding:14px 26px;${F};font-size:15px;line-height:20px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:8px">Visit throuly.com</a></td></tr></table>
<p style="${F};font-size:16px;line-height:24px;color:#000929;font-weight:600;margin:0">The throuly Team</p>
<p style="${F};font-size:15px;line-height:24px;color:#5f647c;margin:0">Real estate on your terms</p>
</td></tr>
<tr><td class="px" style="padding:28px 40px 22px"><img src="${WAVE_URL}" width="520" alt="" style="display:block;border:0;width:100%;max-width:520px;height:auto"></td></tr>
<tr><td class="px" style="padding:0 40px 34px;${F};font-size:15px;line-height:24px;color:#3b4058">
${esc(share)} <a href="${shareUrl}" style="color:#4f3fc0;text-decoration:underline;white-space:nowrap">${esc(shareUrl.replace("https://", ""))}</a>
</td></tr>
</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px"><tr><td class="px" align="center" style="padding:24px 40px 8px;text-align:center;${F};font-size:12px;line-height:18px;color:#8a8fa6">
${esc(footer)}<br><br>throuly &middot; New York City &middot; <a href="https://throuly.com" style="color:#8a8fa6">throuly.com</a>
</td></tr></table>
</td></tr></table>
</body></html>`;
  const { error } = await svc.rpc("enqueue_email", {
    queue_name: "transactional_emails",
    payload: { to, subject: c.subject, text, html, reply_to: REPLY_TO, label: "waitlist_confirmation", idempotency_key: `waitlist-${id}`, message_id: `waitlist-${id}` },
  });
  if (error) console.error("waitlist-signup: could not queue confirmation", error);
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  try {
    const ip =
      req.headers.get("cf-connecting-ip") ??
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      null;

    const body = await req.json().catch(() => ({}));
    const rawEmail = String(body.email ?? "").trim();
    const list = String(body.list ?? "waitlist"); // 'waitlist' or 'pricing_waitlist'
    const source = body.source ? String(body.source).slice(0, 64) : null;
    const desiredTier = body.desired_tier ? String(body.desired_tier) : null;
    const role = ALLOWED_ROLES.has(String(body.role)) ? String(body.role) : null;
    const cleanName = (v: unknown) => {
      const n = String(v ?? "").normalize("NFC").replace(/[\p{C}<>]/gu, " ").replace(/\s+/g, " ").trim().slice(0, 80);
      return n || null;
    };
    const firstName = cleanName(body.first_name);
    const lastName = cleanName(body.last_name);
    const turnstileToken = body.turnstile_token ? String(body.turnstile_token) : null;

    // Always return the same generic response, regardless of failure mode below.
    // A code is always returned (a fresh one when nothing was stored), so the reply never
    // reveals whether an email was already on the list.
    let refCode = newRefCode();
    const generic = () =>
      new Response(JSON.stringify({ ok: true, message: "Thanks — you're on the list.", ref: refCode }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });

    if (!EMAIL_RE.test(rawEmail) || rawEmail.length > 254) return generic();
    if (list !== "waitlist" && list !== "pricing_waitlist") return generic();
    if (list === "pricing_waitlist" && (!desiredTier || !ALLOWED_TIERS.has(desiredTier))) {
      return generic();
    }
    if (ip && rateLimited(ip)) return generic();
    if (rateLimited("email:" + rawEmail.toLowerCase())) return generic();

    const ok = await verifyTurnstile(turnstileToken, ip);
    if (!ok) return generic();

    const svc = createServiceClient();

    if (list === "waitlist") {
      // ON CONFLICT silently collapses duplicates via unique normalized_email index
      const { data: inserted } = await svc
        .from("waitlist")
        .upsert({ email: rawEmail, source, role, first_name: firstName, last_name: lastName, ref_code: refCode } as never, { onConflict: "normalized_email", ignoreDuplicates: true })
        .select("id");
      if (!Array.isArray(inserted) || inserted.length === 0) {
        // Already on the list: hand back their existing code.
        const { data: existing } = await svc.from("waitlist").select("ref_code").eq("normalized_email", rawEmail.toLowerCase()).maybeSingle();
        const code = (existing as { ref_code: string | null } | null)?.ref_code;
        if (code) refCode = code;
        else await svc.from("waitlist").update({ ref_code: refCode } as never).eq("normalized_email", rawEmail.toLowerCase());
      }
      // Only first-time signups get the confirmation email.
      if (Array.isArray(inserted) && inserted.length > 0) await sendConfirmation(svc, rawEmail, (inserted[0] as { id: string }).id, role, firstName, refCode);
    } else {
      await svc
        .from("pricing_waitlist")
        .upsert(
          { email: rawEmail, desired_tier: desiredTier! } as never,
          { onConflict: "normalized_email,desired_tier", ignoreDuplicates: true }
        );
    }

    return generic();
  } catch (e) {
    console.error("waitlist-signup error:", e);
    // Still generic on error
    return new Response(JSON.stringify({ ok: true, message: "Thanks — you're on the list." }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
