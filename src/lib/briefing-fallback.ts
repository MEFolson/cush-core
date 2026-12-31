/**
 * Browser failure path for the briefing form.
 *
 * formsubmit.co does not resolve (NXDOMAIN, checked 31 Dec 2026), so the page
 * does not post there. The visitor is offered a mailto link to
 * mfolson@cushpayments.com with the form contents filled in.
 */

export const FORM_SUBMIT_FALLBACK_TO = "mfolson@cushpayments.com";

export const FALLBACK_FAILURE_MESSAGE =
  "Could not deliver automatically right now. Please write directly to mfolson@cushpayments.com.";

export function briefingMailto(fields: {
  name: string;
  institution: string;
  role: string;
  email: string;
  corridor: string;
  brief: string;
}): string {
  const subject = `Cush Core briefing · ${fields.institution || "website"}`;
  const body = [
    `Name: ${fields.name}`,
    `Institution: ${fields.institution}`,
    `Role: ${fields.role}`,
    `Work email: ${fields.email}`,
    `Markets: ${fields.corridor}`,
    "",
    fields.brief,
  ].join("\n");
  return `mailto:${FORM_SUBMIT_FALLBACK_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
