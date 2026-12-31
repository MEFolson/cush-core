/**
 * Server-only delivery of website enquiries to a real inbox.
 *
 * Two transports, chosen at runtime from environment variables:
 *
 * 1. Resend (preferred once configured). Set RESEND_API_KEY and ENQUIRY_FROM
 *    (a sender on a domain verified in Resend, e.g.
 *    "Cush Core <enquiries@cush-core.com>").
 * 2. FormSubmit.co relay (default, no account or key). The recipient must
 *    click the one-time activation email FormSubmit sends on first use.
 *    Until that click, FormSubmit refuses delivery and the form shows an
 *    error rather than a false "sent" message.
 *
 * ENQUIRY_TO overrides the recipient (default below). ENQUIRY_SITE_ORIGIN
 * overrides the canonical site origin passed to the relay. No secrets live in
 * code.
 *
 * Submitter confirmation: when Resend is configured, a short plain confirmation
 * is also sent to the person who submitted. ENQUIRY_CONFIRM_SUBMITTER turns
 * this off when set to false, 0, no or off. It is on by default whenever
 * Resend is configured, and it is never sent through FormSubmit. A confirmation
 * failure is logged and never changes the result of the main delivery.
 */

export const DEFAULT_ENQUIRY_TO = "mfolson@cushpayments.com";

export type Enquiry = {
  /** Short form name used in the subject line, e.g. "Cush Core briefing". */
  form: string;
  subject: string;
  name: string;
  email: string;
  /** Ordered label/value pairs rendered in the email body. */
  fields: Array<[string, string]>;
  /**
   * Canonical public origin of the site, sent to the relay as Origin/Referer.
   * Kept fixed (not the preview host) so FormSubmit's one-time activation,
   * which is tied to the sending site, carries over from preview to production.
   */
  origin: string;
};

export type DeliveryTransport = "resend" | "formsubmit";

export type DeliveryResult =
  | { ok: true; transport: DeliveryTransport }
  | { ok: false; reason: string; transport: DeliveryTransport };

function env(name: string): string | undefined {
  const v = typeof process !== "undefined" ? process.env?.[name] : undefined;
  return v && v.trim() ? v.trim() : undefined;
}

function textBody(e: Enquiry): string {
  return [
    `${e.form} enquiry from the website.`,
    "",
    ...e.fields.map(([k, v]) => `${k}: ${v || "(not given)"}`),
    "",
    `Reply to this email to answer ${e.name} directly.`,
  ].join("\n");
}

async function viaResend(
  e: Enquiry,
  to: string,
  key: string,
  from: string,
): Promise<DeliveryResult> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: `${e.name.replace(/[<>"]/g, "")} <${e.email}>`,
      subject: e.subject,
      text: textBody(e),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (res.ok) return { ok: true, transport: "resend" };
  return {
    ok: false,
    transport: "resend",
    reason: `resend ${res.status}: ${(await res.text()).slice(0, 300)}`,
  };
}

async function viaFormSubmit(e: Enquiry, to: string): Promise<DeliveryResult> {
  const payload: Record<string, string> = {
    _subject: e.subject,
    _replyto: e.email,
    _template: "table",
    _captcha: "false",
  };
  for (const [k, v] of e.fields) payload[k] = v || "(not given)";

  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Origin: e.origin,
      Referer: `${e.origin}/`,
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15_000),
  });
  const raw = await res.text();
  let data: { success?: unknown; message?: unknown } = {};
  try {
    data = JSON.parse(raw);
  } catch {
    /* non-JSON answer is treated as failure below */
  }
  if (res.ok && (data.success === true || data.success === "true")) {
    return { ok: true, transport: "formsubmit" };
  }
  return {
    ok: false,
    transport: "formsubmit",
    reason: `formsubmit ${res.status}: ${String(data.message ?? raw).slice(0, 300)}`,
  };
}

export async function deliverEnquiry(input: Enquiry): Promise<DeliveryResult> {
  const e = { ...input, origin: env("ENQUIRY_SITE_ORIGIN") ?? input.origin };
  const to = env("ENQUIRY_TO") ?? DEFAULT_ENQUIRY_TO;
  const key = env("RESEND_API_KEY");
  const from = env("ENQUIRY_FROM");
  const transport: DeliveryTransport = key && from ? "resend" : "formsubmit";
  try {
    if (key && from) return await viaResend(e, to, key, from);
    return await viaFormSubmit(e, to);
  } catch (err) {
    return {
      ok: false,
      transport,
      reason: err instanceof Error ? err.message : String(err),
    };
  }
}

const CONFIRM_OFF = new Set(["0", "false", "no", "off"]);

/** True only when Resend is configured and ENQUIRY_CONFIRM_SUBMITTER is not off. */
export function submitterConfirmationEnabled(): boolean {
  const key = env("RESEND_API_KEY");
  const from = env("ENQUIRY_FROM");
  if (!key || !from) return false;
  const flag = env("ENQUIRY_CONFIRM_SUBMITTER");
  if (!flag) return true;
  return !CONFIRM_OFF.has(flag.toLowerCase());
}

export function submitterConfirmationText(name: string): string {
  const greeting = name ? `Hello ${name},` : "Hello,";
  return [
    greeting,
    "",
    "Thank you for your briefing request. We have received it, and a principal will reply to you directly.",
    "",
    "cush-core.com",
  ].join("\n");
}

export type ConfirmationResult =
  { status: "skipped" } | { status: "sent" } | { status: "failed"; reason: string };

/**
 * Send the submitter a plain confirmation through Resend.
 * Never throws. Callers must not treat a failure here as a failed delivery.
 */
export async function sendSubmitterConfirmation(input: {
  name: string;
  email: string;
}): Promise<ConfirmationResult> {
  if (!submitterConfirmationEnabled()) return { status: "skipped" };
  const key = env("RESEND_API_KEY");
  const from = env("ENQUIRY_FROM");
  if (!key || !from) return { status: "skipped" };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [input.email],
        reply_to: DEFAULT_ENQUIRY_TO,
        subject: "Your Cush Core briefing request",
        text: submitterConfirmationText(input.name),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return { status: "sent" };
    return {
      status: "failed",
      reason: `resend ${res.status}: ${(await res.text()).slice(0, 300)}`,
    };
  } catch (err) {
    return { status: "failed", reason: err instanceof Error ? err.message : String(err) };
  }
}

/** Domain of an email address, for logs. Never returns the local part. */
export function emailDomain(email: string): string {
  const at = email.lastIndexOf("@");
  if (at < 0) return "unknown";
  const domain = email
    .slice(at + 1)
    .toLowerCase()
    .replace(/[^a-z0-9.-]/g, "");
  return domain || "unknown";
}

/** Replace email addresses in a log reason so logs do not keep personal data. */
export function redactEmails(value: string): string {
  return value.replace(/[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+/g, "[email]");
}

export function newRequestId(): string {
  return crypto.randomUUID();
}

/* ---------- shared validation helpers ---------- */

export const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

export function clean(v: unknown, max: number): string {
  if (typeof v !== "string") return "";
  // Strip control characters (keep tabs and newlines) and trim.
  let out = "";
  for (const ch of v) {
    const c = ch.charCodeAt(0);
    if (c === 9 || c === 10 || c === 13 || (c >= 32 && c !== 127)) out += ch;
  }
  return out.trim().slice(0, max);
}

export function oneLine(v: string): string {
  return v.replace(/[\r\n]+/g, " ");
}

export function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

export function requestOrigin(request: Request): string {
  const h = request.headers;
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "https";
  return host ? `${proto}://${host}` : new URL(request.url).origin;
}
