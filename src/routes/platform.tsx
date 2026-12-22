import { createFileRoute } from "@tanstack/react-router";
import { ArchitectureExplorer } from "@/components/architecture-explorer";
import { BlueprintStudio } from "@/components/blueprint-studio";
import { RailMesh } from "@/components/rail-mesh";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { AdoptionPaths } from "@/components/adoption-paths";
import { ClosingCtaBand } from "@/components/closing-cta-band";
import { CopyAddition, CopyFaq, CopySection } from "@/components/copy-section";
import { pageMeta } from "@/lib/page-meta";
import { products } from "@/lib/site";
import {
  brandsOneBook,
  contractIsProduct,
  defineOnce,
  onboardingJourney,
  openBanking,
  operatorPortal,
  paymentsProcessing,
  paymentsRailsLine,
  replayExact,
  scaleOut,
} from "@/lib/copy-v2";

export const Route = createFileRoute("/platform")({
  head: () =>
    pageMeta({
      title: "Architecture",
      description:
        "Four layers under one examination: product catalogue, orchestration, immutable BLAKE3 ledger, and multi rail connectivity.",
    }),
  component: PlatformPage,
});

function PlatformPage() {
  return (
    <SiteShell>
      <PageIntro
        folio="02"
        kicker="Architecture"
        title="From the account to the rail."
        lead="Many institutions still stitch a domestic core, a payments hub, and a card processor. Cush Core is the book, the agents, and the rails, licensable under your name."
      />

      {/* Visual 4-Layer Architecture Explorer */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <ArchitectureExplorer />
        </div>
      </section>

      {/* Product Catalogue */}
      <section className="border-b border-line bg-paper-2/40">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">Catalogue</p>
            <h2 className="mt-4 font-display text-3xl font-normal">What the institution can issue.</h2>
          </div>
          <p className="max-w-[65ch] text-sm leading-relaxed text-muted lg:col-span-8 lg:pt-10">
            Each product is a governed blueprint on the same ledger. Customers see
            the institution. The examination sees one book.
          </p>
        </div>
        <ul className="mx-auto max-w-6xl border-t border-line bg-paper">
          {products.map((item, i) => (
            <li key={item.id} className="border-b border-line">
              <div className="grid gap-2 px-5 py-6 sm:px-8 lg:grid-cols-12 lg:gap-8">
                <p className="font-mono text-xs text-signal lg:col-span-2">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display text-2xl font-normal lg:col-span-4">{item.name}</h3>
                <div className="lg:col-span-6">
                  <p className="max-w-[65ch] text-sm leading-relaxed text-muted">{item.line}</p>
                  {item.id === "kyc" ? <CopyAddition block={onboardingJourney} className="mt-6" /> : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:grid lg:grid-cols-12">
          <CopyAddition block={defineOnce} className="lg:col-span-8 lg:col-start-5" />
        </div>
      </section>

      <CopySection block={operatorPortal} />
      <CopySection block={scaleOut} />

      {/* Visual Blueprint Studio */}
      <section className="border-b border-line bg-paper-2/50">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <BlueprintStudio />
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <CopyAddition block={contractIsProduct} />
            <CopyAddition block={brandsOneBook} />
          </div>
        </div>
      </section>

      <CopySection block={replayExact} />

      {/* Interactive RailMesh */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="mb-8 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
                Multi rail clearing
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal">
                Inbound and outbound rails on one book.
              </h2>
            </div>
            <p className="max-w-[56ch] text-sm leading-relaxed text-muted lg:col-span-6">
              {paymentsRailsLine}
            </p>
          </div>
          <RailMesh />
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <CopyAddition block={paymentsProcessing} />
            <CopyAddition block={openBanking} />
          </div>
        </div>
      </section>

      {/* Adoption Paths */}
      <section className="border-b border-line bg-paper-2/40">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
            Adoption paths
          </p>
          <h2 className="mt-3 max-w-[20ch] font-display text-3xl font-normal sm:text-4xl">
            Coexist beside your incumbent core from day one.
          </h2>
          <div className="mt-10">
            <AdoptionPaths />
          </div>
          {replayExact.faq ? <div className="mt-10"><CopyFaq faq={replayExact.faq} /></div> : null}
        </div>
      </section>

      <ClosingCtaBand
        eyebrow="Architecture walkthrough"
        title="Examine all four layers under your mandate."
        body="Walk through the Product Catalogue Studio, balanced NUMERIC(24,8) double entry envelopes and multi rail clearing with our Chief Architect."
        secondaryHref="/sandbox"
        secondaryLabel="Try the tamper demo"
      />
    </SiteShell>
  );
}
