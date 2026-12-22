import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { TamperDemo } from "@/components/tamper-demo";
import { ClosingCtaBand } from "@/components/closing-cta-band";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/sandbox")({
  head: () =>
    pageMeta({
      title: "Interactive Sandbox · Tamper vs Immutable BLAKE3 Ledger",
      description:
        "Test Cush Core’s quantum resistant BLAKE3 ledger and five step control plane directly in the browser. Simulate an insider tamper and watch cryptographic detection.",
    }),
  component: SandboxPage,
});

function SandboxPage() {
  return (
    <SiteShell>
      <PageIntro
        folio="Sandbox"
        kicker="Interactive proof"
        title="Tamper vs immutable BLAKE3 ledger."
        lead="Run a live client side BLAKE3 hash chain in your browser. Post entries, simulate an insider overwriting a £50.00 deposit in place, and see how Cush Core detects the mismatch and records corrections through append only reversals."
      />

      <section className="border-b border-night-line bg-night py-12 text-night-fg sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <TamperDemo />
        </div>
      </section>

      <section className="border-b border-line bg-paper text-ink">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-3">
          <div className="border-t border-line pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
              01 · Real BLAKE3
            </p>
            <h2 className="mt-2 font-display text-2xl font-normal">
              Genuine cryptographic hashes
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Every block hash above is computed live in your browser using the BLAKE3 specification.
              No RSA anywhere in the stack. Illustrative transaction data only.
            </p>
          </div>
          <div className="border-t border-line pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
              02 · Hard AI boundary
            </p>
            <h2 className="mt-2 font-display text-2xl font-normal">
              AI reads intent. Ledger keeps the promise.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Switch to Tab 02 above to walk through the five step control plane showing how advisory
              agents propose and score without ever holding write access to the ledger.
            </p>
          </div>
          <div className="border-t border-line pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
              03 · Dedicated environment
            </p>
            <h2 className="mt-2 font-display text-2xl font-normal">
              Private institutional evaluation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              For bank engineering teams and supervisors evaluating Cush Core v1 ahead of 2027
              production, dedicated evaluation environments are provisioned during a{" "}
              <Link
                to="/briefing"
                className="text-ink underline decoration-signal underline-offset-4 hover:text-signal"
              >
                principal briefing
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <ClosingCtaBand
        eyebrow="Engineering & supervisory review"
        title="Examine Cush Core v1 with our Chief Architect."
        body="Walk through the live Cush Core v1 codebase, PostgreSQL backed ledger shards, BLAKE3 verification and examiner replay in a private session."
        secondaryHref="/intelligence"
        secondaryLabel="Replay an instruction"
      />
    </SiteShell>
  );
}
