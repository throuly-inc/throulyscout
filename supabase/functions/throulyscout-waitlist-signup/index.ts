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

const SHARE_URL = "https://throuly.com/?ref=share";
const REPLY_TO = "throuly <info@throuly.com>";

// The confirmation email, written for what the person picked in the popup.
// No role (the newsletter form) gets the general version.
const COPY: Record<string, { subject: string; intro: string; points: string[]; next: string }> = {
  buyer: {
    subject: "You're on the list. Your home search starts here.",
    intro: "Thanks for joining the throuly waitlist. We launch soon in New York City, and you'll be one of the first in.",
    points: [
      "Search homes with your real numbers: monthly cost, cash to close and loan type on every listing.",
      "Stay private. Sellers see an alias like Buyer 7Q4K, not your name, phone or email.",
      "Tour, offer and close in one place, with an agent only when you want one.",
    ],
    next: "We'll email you the day we open so you can set up your search before everyone else.",
  },
  seller: {
    subject: "You're on the list. Let's get your home sold.",
    intro: "Thanks for joining the throuly waitlist. We launch soon in New York City, and you'll be one of the first sellers in.",
    points: [
      "List your home and reach serious buyers who already know what they can afford.",
      "Compare every offer side by side, with your net proceeds for each.",
      "One flat fee, not a percentage of your sale price.",
    ],
    next: "We'll email you the day we open so you can get your listing ready early.",
  },
  agent: {
    subject: "You're on the list. Compass is coming for agents.",
    intro: "Thanks for joining the throuly waitlist. We launch soon in New York City, and you'll be among the first agents on Compass.",
    points: [
      "Run every deal in one place: clients, showings, offers and closing on one timeline.",
      "Your clients follow along themselves, so fewer \"any update?\" texts.",
      "Get matched with buyers and sellers in the areas you know.",
    ],
    next: "Before launch we'll reach out to set up your account and check your license.",
  },
  pro: {
    subject: "You're on the list. Get booked inside real deals.",
    intro: "Thanks for joining the throuly waitlist. We launch soon in New York City, and you'll be among the first throuly Professionals.",
    points: [
      "Get booked for inspections and repairs on homes that are under contract.",
      "Send quotes and share reports right inside the deal.",
      "Get paid through throuly when the work is done.",
    ],
    next: "Before launch we'll be in touch to check your license and insurance.",
  },
  default: {
    subject: "You're on the throuly waitlist",
    intro: "Thanks for joining the throuly waitlist. We launch soon in New York City.",
    points: [
      "Search, sell or represent from one place, without handing out your information.",
      "One platform for every step, from the first search to the keys.",
    ],
    next: "We'll email you the day we open.",
  },
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Queues the confirmation email; the email-queue function sends it via Resend.
async function sendConfirmation(svc: ReturnType<typeof createServiceClient>, to: string, id: string, role: string | null) {
  const c = COPY[role ?? ""] ?? COPY.default;
  const share = "Know someone buying or selling in New York City? Share the waitlist:";
  const footer = "You're getting this because you joined the throuly waitlist. Reply to this email with any questions, or to leave the list.";
  const text = [
    "You're on the list.", "", c.intro, "", ...c.points.map((p) => `- ${p}`), "", c.next, "",
    `${share} ${SHARE_URL}`, "", "Thanks,", "The throuly team", "", footer,
  ].join("\n");
  const li = c.points.map((p) => `<li style="margin:0 0 8px">${esc(p)}</li>`).join("");
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;color:#000929;max-width:520px;margin:0 auto;padding:24px">
<p style="font-size:24px;font-weight:600;margin:0 0 12px">You're on the list.</p>
<p style="font-size:15px;line-height:1.55;margin:0 0 16px">${esc(c.intro)}</p>
<ul style="font-size:15px;line-height:1.5;margin:0 0 16px;padding-left:20px">${li}</ul>
<p style="font-size:15px;line-height:1.55;margin:0 0 20px">${esc(c.next)}</p>
<div style="background:#f5f6fa;border-radius:12px;padding:14px 16px;margin:0 0 20px;font-size:14px;line-height:1.5">${esc(share)}<br><a href="${SHARE_URL}" style="color:#2a2470;font-weight:600">throuly.com</a></div>
<p style="font-size:15px;line-height:1.55;margin:0 0 24px">Thanks,<br>The throuly team</p>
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
    const turnstileToken = body.turnstile_token ? String(body.turnstile_token) : null;

    // Always return the same generic response, regardless of failure mode below.
    const generic = () =>
      new Response(JSON.stringify({ ok: true, message: "Thanks — you're on the list." }), {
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
        .upsert({ email: rawEmail, source, role } as never, { onConflict: "normalized_email", ignoreDuplicates: true })
        .select("id");
      // Only first-time signups get the confirmation email.
      if (Array.isArray(inserted) && inserted.length > 0) await sendConfirmation(svc, rawEmail, (inserted[0] as { id: string }).id, role);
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
