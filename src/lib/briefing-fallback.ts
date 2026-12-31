/**
 * Last resort browser failure path for the briefing form.
 *
 * When automatic storage or email delivery is unavailable, the visitor is
 * offered a prefilled mailto link to mfolson@cushpayments.com.
 */

export const DIRECT_ENQUIRY_EMAIL = "mfolson@cushpayments.com";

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
  return `mailto:${DIRECT_ENQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
