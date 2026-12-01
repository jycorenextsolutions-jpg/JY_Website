import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { contactSchema, HONEYPOT_FIELD } from "@/lib/contact-schema";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 20_000;
const RATE_LIMIT = { max: 5, windowMs: 15 * 60 * 1000 };

/**
 * Best-effort, per-instance in-memory rate limiter. Good enough for a small site;
 * on multi-instance/serverless hosting, swap for a shared store (e.g. Upstash).
 */
const hits = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  if (recent.length >= RATE_LIMIT.max) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (times.every((t) => now - t >= RATE_LIMIT.windowMs)) hits.delete(k);
    }
  }
  return false;
}

function clientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function json(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, { status });
}

export async function POST(req: Request) {
  const length = Number(req.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    return json(413, { ok: false, message: "Your message is too large." });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json(400, { ok: false, message: "Invalid request." });
  }
  if (typeof body !== "object" || body === null) {
    return json(400, { ok: false, message: "Invalid request." });
  }

  // Honeypot filled → silently pretend success so bots learn nothing.
  const trap = (body as Record<string, unknown>)[HONEYPOT_FIELD];
  if (typeof trap === "string" && trap.trim() !== "") {
    return json(200, { ok: true });
  }

  if (isRateLimited(clientIp(req))) {
    return json(429, {
      ok: false,
      message: "Too many messages sent recently. Please wait a few minutes and try again.",
    });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error);
    const firstErrors = Object.fromEntries(
      Object.entries(fieldErrors).map(([k, v]) => [k, (v as string[] | undefined)?.[0]]),
    );
    return json(400, { ok: false, message: "Please correct the highlighted fields.", fieldErrors: firstErrors });
  }

  const { RESEND_API_KEY, CONTACT_EMAIL, RESEND_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_EMAIL || !RESEND_FROM_EMAIL) {
    console.error("[contact] Missing RESEND_API_KEY, CONTACT_EMAIL or RESEND_FROM_EMAIL");
    return json(500, {
      ok: false,
      message: "The contact form is temporarily unavailable. Please try again later.",
    });
  }

  const { name, email, subject, message } = parsed.data;
  const resend = new Resend(RESEND_API_KEY);

  try {
    const { error } = await resend.emails.send({
      from: RESEND_FROM_EMAIL,
      to: [CONTACT_EMAIL],
      replyTo: email,
      subject: `New website enquiry: ${subject}`.replace(/[\r\n]+/g, " "),
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      html: `
        <h2 style="font-family:sans-serif;color:#071629">New website enquiry</h2>
        <p style="font-family:sans-serif"><strong>Name:</strong> ${escapeHtml(name)}<br/>
        <strong>Email:</strong> ${escapeHtml(email)}<br/>
        <strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p style="font-family:sans-serif;white-space:pre-wrap">${escapeHtml(message)}</p>
      `,
    });
    if (error) {
      console.error("[contact] Resend error:", error);
      return json(502, { ok: false, message: "We couldn't send your message right now. Please try again later." });
    }
  } catch (err) {
    console.error("[contact] Unexpected send failure:", err);
    return json(502, { ok: false, message: "We couldn't send your message right now. Please try again later." });
  }

  return json(200, { ok: true });
}
