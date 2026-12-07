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

// Queues the welcome email; the email-queue function sends it via Resend.
async function sendConfirmation(svc: ReturnType<typeof createServiceClient>, to: string, id: string, role: string | null, firstName: string | null) {
  const c = COPY[role ?? ""] ?? COPY.default;
  // Only a name that looks like a name goes into the greeting, so the form can't be used to send
  // someone else an email that opens with a link or a message (e.g. "Hi visit scam.com,").
  const greeting = firstName && SAFE_NAME.test(firstName) ? `Hi ${firstName},` : "Hi there,";
  const lead = "With throuly, you’ll be able to:";
  const footer = "You’re getting this because you joined the throuly waitlist. Reply to this email with any questions, or to leave the list.";
  const text = [
    greeting, "",
    ...c.before.flatMap((l) => [l, ""]),
    ...(c.points.length ? [lead, ...c.points.map((p) => `- ${p}`), ""] : []),
    ...c.after.flatMap((l) => [l, ""]),
    "The throuly Team", "Real estate, on your terms.", "", "throuly.com", "", footer,
  ].join("\n");
  const para = (l: string) => `<p style="font-size:15px;line-height:1.6;margin:0 0 16px">${esc(l)}</p>`;
  const list = c.points.length
    ? `${para(lead)}<ul style="font-size:15px;line-height:1.6;margin:0 0 16px;padding-left:20px">${c.points.map((p) => `<li style="margin:0 0 6px">${esc(p)}</li>`).join("")}</ul>`
    : "";
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;color:#000929;max-width:520px;margin:0 auto;padding:24px">
${para(greeting)}${c.before.map(para).join("")}${list}${c.after.map(para).join("")}
<p style="font-size:15px;line-height:1.6;margin:8px 0 4px;font-weight:600">The throuly Team</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 16px;color:#5f647c">Real estate, on your terms.</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 24px"><a href="https://throuly.com" style="color:#2a2470;font-weight:600">throuly.com</a></p>
<p style="font-size:12px;line-height:1.5;color:#5f647c;margin:0">${esc(footer)}</p></div>`;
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
      if (Array.isArray(inserted) && inserted.length > 0) await sendConfirmation(svc, rawEmail, (inserted[0] as { id: string }).id, role, firstName);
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
