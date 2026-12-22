import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { TamperDemo } from "@/components/tamper-demo";
import { RailMesh } from "@/components/rail-mesh";
import { ClosingCtaBand } from "@/components/closing-cta-band";
import { ScrollReveal } from "@/components/scroll-reveal";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/sandbox")({
  head: () =>
    pageMeta({
      title: "Interactive Sandbox · Multi Rail Settlement and BLAKE3 Tamper Simulator",
      description:
        "Test Cush Core’s quantum resistant BLAKE3 ledger, global settlement corridors and five step control plane directly in the browser. Export real JSON verification receipts.",
      path: "/sandbox",
      image: "/og-sandbox.jpg",
      imageAlt: "Cush Core Interactive Sandbox and BLAKE3 Tamper Simulator",
    }),
  component: SandboxPage,
});

function SandboxPage() {
  return (
    <SiteShell>
      <PageIntro
        folio="05"
        kicker="Interactive sandbox"
        title="Multi rail settlement and BLAKE3 tamper simulator."
        lead="Select two global financial centres, run a simulated double entry settlement batch, trigger an insider edit or weekend cutover failure, and download a cryptographic JSON verification receipt directly in your browser."
      />

      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
          <TamperDemo />
        </div>
      </section>

      <section className="border-b border-line bg-paper-2/40">
        <ScrollReveal className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-18">
          <div className="mb-8 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
                Global rail mesh
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal text-ink">
                Inspect every inbound and outbound rail on the single book.
              </h2>
            </div>
            <p className="max-w-[54ch] text-sm leading-relaxed text-muted lg:col-span-6">
              Explore how domestic instant payment schemes, RTGS rails and card networks connect
              directly to Cush Core’s append only ledger without separate reconciliation silos.
            </p>
          </div>
          <RailMesh />
          <p className="mt-6 text-sm text-muted">
            Ready to share a tailored summary with your committee?{" "}
            <Link
              to="/briefing"
              hash="boardroom-brief"
              className="font-medium text-ink underline decoration-signal underline-offset-4 hover:text-signal"
            >
              Generate a print ready Boardroom Brief
            </Link>
            .
          </p>
        </ScrollReveal>
      </section>

      <ClosingCtaBand
        eyebrow="Live principal walkthrough"
        title="Examine the full control plane under your mandate."
        body="Book a private technical session with our principals to inspect the Product Catalogue Studio, deterministic policy engine and BLAKE3 ledger replay."
        secondaryHref="/platform"
        secondaryLabel="Explore platform architecture"
      />
    </SiteShell>
  );
}
