import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageMeta({
      title: "Privacy Notice",
      description:
        "How personal data submitted through cush-core.com and the principal briefing form is collected, stored and protected under UK GDPR.",
      path: "/privacy",
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <SiteShell>
      <PageIntro
        folio="L1"
        kicker="Privacy"
        title="Privacy notice."
        lead="How personal data submitted through cush-core.com is collected, stored, and protected under the UK General Data Protection Regulation and the Data Protection Act 2018."
      />

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-4xl space-y-10 px-5 py-14 text-sm leading-relaxed text-muted sm:px-8 sm:py-16">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
              Last updated · 1 January 2027
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-normal text-ink">1. Data controller</h2>
            <p>
              This website (cush-core.com) is operated by Matthew Folson trading as Cush, based in
              the United Kingdom. Formal corporate incorporation is currently in progress in the
              United Kingdom, the United States, Ghana and Mauritius. Neither Cush Core nor Cush
              Payments is currently incorporated, live, regulated or licensed.
            </p>
            <p>
              For all privacy enquiries and data subject requests, contact{" "}
              <a
                href="mailto:mfolson@cushpayments.com"
                className="text-ink underline decoration-signal underline-offset-4"
              >
                mfolson@cushpayments.com
              </a>
              .
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-normal text-ink">2. Personal data we collect</h2>
            <p>
              When you submit a principal briefing enquiry through the{" "}
              <Link to="/briefing" className="text-ink underline decoration-signal underline-offset-4">
                /briefing
              </Link>{" "}
              form, we collect only the information you provide:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Your name (required)</li>
              <li>Your institution or organisation name (required)</li>
              <li>Your work email address (required)</li>
              <li>Your role or title (optional)</li>
              <li>Your corridor, market or technical focus (optional)</li>
              <li>Your enquiry brief or message (optional)</li>
            </ul>
            <p>
              Our server also generates a briefing reference identifier and records the timestamp of
              your submission. We do not use third party advertising trackers or sell personal data.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-normal text-ink">
              3. Purpose and lawful basis
            </h2>
            <p>
              We process briefing enquiry data solely to respond to your request, arrange a technical
              or commercial walkthrough, and keep an accurate record of institutional correspondence.
              Our lawful bases under UK GDPR are Article 6(1)(b) (taking steps at your request prior
              to entering into a contract) and Article 6(1)(f) (legitimate interests in responding to
              institutional and investor enquiries).
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-normal text-ink">
              4. Storage, processors and international transfers
            </h2>
            <p>
              To operate this website and deliver briefing enquiries reliably, we use the following
              infrastructure processors:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong className="font-medium text-ink">Vercel</strong> for website hosting and
                serverless request handling.
              </li>
              <li>
                <strong className="font-medium text-ink">Neon Postgres</strong> for durable database
                storage of submitted briefing enquiries.
              </li>
              <li>
                <strong className="font-medium text-ink">Resend</strong> for transactional email
                delivery of your enquiry to our principals and your confirmation receipt.
              </li>
            </ul>
            <p>
              Where processors handle data outside the United Kingdom, transfers are protected by
              appropriate safeguards such as standard contractual clauses or UK adequacy regulations.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-normal text-ink">5. Retention</h2>
            <p>
              We retain briefing enquiry records only for as long as necessary to handle your enquiry
              and any resulting institutional discussions, and in any event no longer than 24 months
              from last contact unless a commercial relationship is established or we are required by
              law to keep records longer. You may ask us to delete your enquiry record at any time.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-normal text-ink">6. Your rights</h2>
            <p>
              Under UK GDPR you have the right to request access to your personal data, rectification
              of inaccurate data, erasure, restriction of processing, data portability, and to object
              to processing based on legitimate interests. To exercise any of these rights, email{" "}
              <a
                href="mailto:mfolson@cushpayments.com"
                className="text-ink underline decoration-signal underline-offset-4"
              >
                mfolson@cushpayments.com
              </a>
              . You also have the right to lodge a complaint with the UK Information Commissioner’s
              Office at{" "}
              <a
                href="https://ico.org.uk"
                target="_blank"
                rel="noreferrer"
                className="text-ink underline decoration-signal underline-offset-4"
              >
                ico.org.uk
              </a>
              .
            </p>
          </div>

          <div className="border-t border-line pt-6 text-xs">
            See also:{" "}
            <Link to="/terms" className="text-ink underline decoration-signal underline-offset-4">
              Terms of use
            </Link>
            {" · "}
            <Link to="/legal" className="text-ink underline decoration-signal underline-offset-4">
              Legal notice
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
