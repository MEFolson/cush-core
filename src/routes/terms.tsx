import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageMeta({
      title: "Terms of Use",
      description:
        "Terms governing access to cush-core.com, the interactive browser sandbox, and institutional materials.",
      path: "/terms",
    }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <SiteShell>
      <PageIntro
        folio="L2"
        kicker="Terms"
        title="Terms of use."
        lead="Terms governing access to cush-core.com, its technical materials, and the interactive browser demonstration."
      />

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-4xl space-y-10 px-5 py-14 text-sm leading-relaxed text-muted sm:px-8 sm:py-16">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
              Last updated · 1 January 2027
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-normal text-ink">1. Operator and status</h2>
            <p>
              This website (cush-core.com) is operated by Matthew Folson trading as Cush in the
              United Kingdom. Corporate incorporation is in progress in the United Kingdom, the
              United States, Ghana and Mauritius. Cush Core and Cush Payments are pre revenue and are
              not currently incorporated, live, regulated or licensed.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-normal text-ink">
              2. Informational purpose only
            </h2>
            <p>
              All content on this website is provided for general institutional and technical
              information only. Nothing on this site constitutes financial advice, legal advice, a
              regulated banking or payment service, a financial promotion, an offer or solicitation
              to buy or sell securities, or a binding commercial commitment. Any software licensing,
              pilot, or investment relationship is subject to formal written agreements and
              applicable regulatory approvals.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-normal text-ink">
              3. Interactive sandbox disclaimer
            </h2>
            <p>
              The interactive sandbox on{" "}
              <Link to="/sandbox" className="text-ink underline decoration-signal underline-offset-4">
                /sandbox
              </Link>{" "}
              is an illustrative browser demonstration of BLAKE3 hash chaining and control plane
              concepts. It does not process real funds, connect to live payment networks, or
              constitute a regulated banking production environment.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-normal text-ink">4. Intellectual property</h2>
            <p>
              Unless otherwise stated, the text, design, trademarks, diagrams and code on this
              website belong to Matthew Folson trading as Cush or its respective licensors. You may
              view and share links to public pages for institutional evaluation, but you may not
              reproduce or misrepresent this site as your own.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-normal text-ink">5. Acceptable use</h2>
            <p>
              You agree not to misuse the briefing form, submit false enquiries, attempt unauthorised
              access to infrastructure, or disrupt availability of this website.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-normal text-ink">
              6. Liability and governing law
            </h2>
            <p>
              This website is provided on an as is basis without warranties of any kind to the
              fullest extent permitted by law. Nothing in these terms excludes or limits liability
              where it cannot legally be excluded under English law. These terms are governed by and
              construed in accordance with the laws of England and Wales, and the courts of England
              and Wales have exclusive jurisdiction.
            </p>
          </div>

          <div className="border-t border-line pt-6 text-xs">
            See also:{" "}
            <Link to="/privacy" className="text-ink underline decoration-signal underline-offset-4">
              Privacy notice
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
