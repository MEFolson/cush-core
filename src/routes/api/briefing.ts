import { createFileRoute } from "@tanstack/react-router";
import {
  EMAIL_RE,
  clean,
  deliverEnquiry,
  emailDomain,
  json,
  newRequestId,
  oneLine,
  redactEmails,
  requestOrigin,
  sendSubmitterConfirmation,
} from "@/lib/enquiry-delivery.server";
import { markBriefingDelivered, newBriefingReference, persistBriefing } from "@/lib/briefing-store.server";

/**
 * POST /api/briefing
 * 1. Validate the payload.
 * 2. Save the record durably in briefing_enquiries.
 * 3. Email the enquiry to ENQUIRY_TO (default mfolson@cushpayments.com) via Resend.
 * 4. Return { ok: true } only when BOTH the durable save and internal email succeed.
 * 5. Send a short visitor confirmation (failure is logged and never fails the request).
 */
export const Route = createFileRoute("/api/briefing")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const requestId = newRequestId();
        let body: Record<string, unknown>;
        try {
          body = (await request.json()) as Record<string, unknown>;
        } catch {
          console.error(`[briefing] invalid json request=${requestId}`);
          return json(400, { ok: false, error: "Invalid request." });
        }

        // Honeypot: real visitors never see or fill this field.
        if (clean(body.website, 200)) {
          console.info(`[briefing] honeypot request=${requestId}`);
          return json(200, { ok: true });
        }

        const name = oneLine(clean(body.name, 120));
        const institution = oneLine(clean(body.institution, 160));
        const role = oneLine(clean(body.role, 120));
        const email = oneLine(clean(body.email, 200));
        const corridor = oneLine(clean(body.corridor, 300));
        const brief = clean(body.brief, 4000);
        // Generated on the server. Any client supplied reference is ignored.
        let reference = newBriefingReference();
        const domain = emailDomain(email);

        if (!name || !institution || !email) {
          console.error(
            `[briefing] rejected request=${requestId} domain=${domain} reason=missing_fields`,
          );
          return json(422, { ok: false, error: "Name, institution and work email are required." });
        }
        if (!EMAIL_RE.test(email)) {
          console.error(
            `[briefing] rejected request=${requestId} domain=${domain} reason=invalid_email`,
          );
          return json(422, { ok: false, error: "Enter a valid work email." });
        }

        const saved = await persistBriefing({
          id: requestId,
          name,
          institution,
          role,
          email,
          corridor,
          brief,
          reference,
        });
        if (saved.stored) reference = saved.reference;
        if (saved.stored) {
          console.info(
            `[briefing] persisted request=${requestId} durable=${saved.durable} domain=${domain}`,
          );
        } else {
          console.error(
            `[briefing] persist failed request=${requestId} domain=${domain} reason=${redactEmails(saved.reason)}`,
          );
        }

        const result = await deliverEnquiry({
          form: "Cush Core briefing",
          subject: `Cush Core briefing · ${institution} · ${reference}`,
          name,
          email,
          origin: "https://cush-core.com",
          fields: [
            ["Reference", reference],
            ["Full name", name],
            ["Institution", institution],
            ["Role", role],
            ["Work email", email],
            ["Markets of interest", corridor],
            ["What they wish to examine", brief],
            ["Submitted from", `${requestOrigin(request)}/briefing`],
          ],
        });

        if (!result.ok) {
          console.error(
            `[briefing] delivery failed request=${requestId} transport=${result.transport} domain=${domain} stored=${saved.stored} durable=${saved.durable} reason=${redactEmails(result.reason)}`,
          );
          return json(502, {
            ok: false,
            error: "delivery_failed",
            stored: saved.stored,
            durable: saved.durable,
            delivered: false,
          });
        }

        if (saved.stored) await markBriefingDelivered(requestId);

        if (!saved.stored || !saved.durable) {
          console.error(
            `[briefing] durable storage unavailable request=${requestId} stored=${saved.stored} durable=${saved.durable} domain=${domain}`,
          );
          return json(502, {
            ok: false,
            error: "storage_failed",
            stored: saved.stored,
            durable: saved.durable,
            delivered: true,
          });
        }

        console.info(
          `[briefing] delivered request=${requestId} transport=${result.transport} durable=true domain=${domain}`,
        );

        try {
          const confirmation = await sendSubmitterConfirmation({ name, email, reference });
          if (confirmation.status === "sent") {
            console.info(`[briefing] confirmation sent request=${requestId} domain=${domain}`);
          } else if (confirmation.status === "failed") {
            console.error(
              `[briefing] confirmation failed request=${requestId} domain=${domain} reason=${redactEmails(confirmation.reason)}`,
            );
          }
        } catch (err) {
          const reason = err instanceof Error ? err.message : String(err);
          console.error(
            `[briefing] confirmation failed request=${requestId} domain=${domain} reason=${redactEmails(reason)}`,
          );
        }

        return json(200, { ok: true, reference });
      },
    },
  },
});
