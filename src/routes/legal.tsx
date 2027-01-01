import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/legal")({
  head: () =>
    pageMeta({
      title: "Legal & Regulatory Notice",
      description:
        "Operator details, incorporation status, and regulatory posture for Cush Core (cush-core.com).",
      path: "/legal",
    }),
  component: LegalPage,
});

function LegalPage() {
  return (
    <SiteShell>
      <PageIntro
        folio="L3"
        kicker="Legal"
        title="Legal and regulatory notice."
        lead="Operator disclosure, corporate incorporation status, and regulatory posture for cush-core.com."
      />

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-4xl space-y-10 px-5 py-14 text-sm leading-relaxed text-muted sm:px-8 sm:py-16">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
              Last updated · 1 January 2027
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-normal text-ink">1. Website operator</h2>
            <p>
              This website is operated by <strong className="font-medium text-ink">Matthew Folson trading as Cush</strong>,
              United Kingdom.
            </p>
            <p>
              Contact:{" "}
              <a
                href="mailto:mfolson@cushpayments.com"
                className="text-ink underline decoration-signal underline-offset-4"
              >
                mfolson@cushpayments.com
              </a>
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-normal text-ink">2. Corporate status</h2>
            <p>
              Formal incorporation of operating entities is in progress in the United Kingdom, the
              United States, Ghana and Mauritius. No operating company is currently incorporated.
              Once incorporation and formal IP assignment formalities are completed, entity
              registration numbers and registered office addresses will be published on this page.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-normal text-ink">3. Regulatory status</h2>
            <p>
              Neither Cush Core nor Cush Payments is currently authorised, licensed or regulated by
              the Financial Conduct Authority (FCA), the Prudential Regulation Authority (PRA), the
              Bank of Ghana, FinCEN, or any other financial regulator, and no regulatory applications
              have yet been submitted.
            </p>
            <p>
              Cush Core is designed as licensable core banking software for banks, payment companies
              and financial institutions. Any licensed institution deploying Cush Core operates under
              its own regulatory permissions and supervisory obligations.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-normal text-ink">4. Related policies</h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <Link to="/privacy" className="text-ink underline decoration-signal underline-offset-4">
                  Privacy notice (/privacy)
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-ink underline decoration-signal underline-offset-4">
                  Terms of use (/terms)
                </Link>
              </li>
              <li>
                <Link to="/trust" className="text-ink underline decoration-signal underline-offset-4">
                  Governance and cryptographic posture (/trust)
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
