/**
 * Browser fallback for the briefing form.
 *
 * Used only when POST /api/briefing does not succeed. The relay address matches
 * the server default recipient (ENQUIRY_TO, default mfolson@cushpayments.com).
 *
 * FormSubmit can answer HTTP 200 while refusing the send (for example when the
 * address is not activated). A response counts as delivered only when the JSON
 * body says success is true or "true", the same rule the server relay uses.
 */

export const FORM_SUBMIT_FALLBACK_TO = "mfolson@cushpayments.com";
export const FORM_SUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${FORM_SUBMIT_FALLBACK_TO}`;

export const FALLBACK_FAILURE_MESSAGE =
  "Could not deliver automatically right now. Please write directly to mfolson@cushpayments.com.";

export function formSubmitAccepted(httpOk: boolean, body: unknown): boolean {
  if (!httpOk || typeof body !== "object" || body === null) return false;
  const success = (body as { success?: unknown }).success;
  return success === true || success === "true";
}
