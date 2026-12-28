"use server";

import { headers } from "next/headers";
import { limits, type FieldError, type FormState } from "@/lib/enquiry";

// Best-effort limit per server instance. Turnstile is the stronger protection.
const hits = new Map<string, number[]>();
function limited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(key, recent);
  return recent.length > 5;
}

async function turnstileOk(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    signal: AbortSignal.timeout(8000),
  });
  return ((await res.json()) as { success?: boolean }).success === true;
}

export async function sendEnquiry(_prev: FormState, data: FormData): Promise<FormState> {
  const values: Record<string, string> = {};
  for (const [key, max] of Object.entries(limits)) values[key] = String(data.get(key) ?? "").trim().slice(0, max);
  values.consent = data.get("consent") === "yes" ? "yes" : "";
  const kind = data.get("kind") === "quote" ? "Quotation request" : "Contact message";

  // Hidden field that people never see; automated tools tend to fill it.
  if (String(data.get("website") ?? "")) return { status: "spam", errors: {}, values };

  const errors: Record<string, FieldError> = {};
  for (const key of ["name", "email", "message"]) if (!values[key]) errors[key] = "required";
  if (values.email && !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(values.email)) errors.email = "email";
  if (values.message && values.message.length < 10) errors.message = "short";
  if (data.get("consent") !== "yes") errors.consent = "consent";
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  const h = await headers();
  const ip = h.get("x-nf-client-connection-ip") ?? h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (limited(ip)) return { status: "limited", errors: {}, values };

  const { RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM } = process.env;
  try {
    if (!(await turnstileOk(String(data.get("cf-turnstile-response") ?? ""), ip))) return { status: "spam", errors: {}, values };
    if (!RESEND_API_KEY || !ENQUIRY_TO || !ENQUIRY_FROM) {
      console.error("Enquiry not sent: email delivery is not configured.");
      return { status: "failed", errors: {}, values };
    }
    const lines = Object.entries(values).filter(([k, v]) => v && k !== "message" && k !== "consent").map(([k, v]) => `${k}: ${v.replace(/[\r\n]+/g, " ")}`);
    const res = await fetch(process.env.RESEND_API_URL || "https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: ENQUIRY_FROM,
        to: [ENQUIRY_TO],
        reply_to: values.email,
        subject: `${kind} from ${values.name.replace(/[\r\n]+/g, " ")}`,
        text: `${lines.join("\n")}\nconsent: yes\n\n${values.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Email provider answered ${res.status}`);
    return { status: "success", errors: {}, values: {} };
  } catch (error) {
    console.error("Enquiry not sent:", error instanceof Error ? error.message : error);
    return { status: "failed", errors: {}, values };
  }
}
