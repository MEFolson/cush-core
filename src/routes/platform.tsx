import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArchitectureExplorer } from "@/components/architecture-explorer";
import { BlueprintStudio } from "@/components/blueprint-studio";
import { RailMesh } from "@/components/rail-mesh";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { AdoptionPaths } from "@/components/adoption-paths";
import { ClosingCtaBand } from "@/components/closing-cta-band";
import { CopyAddition, CopyFaq, CopySection } from "@/components/copy-section";
import { ScrollReveal } from "@/components/scroll-reveal";
import { DetailsDrawer } from "@/components/details-drawer";
import { EXECUTIVE_LENSES, EXECUTIVE_LENS_LIST, parseExecutiveLens, type ExecutiveLensId } from "@/lib/executive-lens";
import { cn } from "@/lib/utils";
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
  validateSearch: (search: Record<string, unknown>): { lens?: ExecutiveLensId } => ({
    lens:
      search.lens === "cto" || search.lens === "cfo" || search.lens === "investor"
        ? search.lens
        : undefined,
  }),
  head: () =>
    pageMeta({
      title: "Architecture",
      description:
        "Four layers under one examination: product catalogue, orchestration, immutable BLAKE3 ledger, and multi rail connectivity.",
      path: "/platform",
      image: "/og-platform.jpg",
      imageAlt: "Cush Core Platform Architecture: Four layers, one double entry ledger",
    }),
  component: PlatformPage,
});

function PlatformPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const [localLens, setLocalLens] = useState<ExecutiveLensId>(() => parseExecutiveLens(search.lens));
  const activeLensId = search.lens ?? localLens;
  const activeLens = EXECUTIVE_LENSES[activeLensId];

  function handleSelectLens(next: ExecutiveLensId) {
    setLocalLens(next);
    void navigate({
      search: (prev) => ({ ...prev, lens: next }),
      replace: true,
      resetScroll: false,
    });
  }

  return (
    <SiteShell>
      <PageIntro
        folio="02"
        kicker="Architecture"
        title="From the account to the rail."
        lead="Many institutions still stitch a domestic core, a payments hub, and a card processor. Cush Core is the book, the agents, and the rails, licensable under your name."
      />

      {/* Executive Lens Architecture Strip */}
      <section className="border-b border-line bg-paper-2/50">
        <ScrollReveal className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Platform executive lens">
              {EXECUTIVE_LENS_LIST.map((item) => {
                const active = item.id === activeLensId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectLens(item.id)}
                    className={cn(
                      "min-h-11 border-b-2 px-1 pb-1 pt-1 font-mono text-xs transition-colors sm:mr-4 sm:min-h-9",
                      active
                        ? "border-night text-ink font-medium"
                        : "border-transparent text-muted hover:text-ink",
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <Link
              to="/briefing"
              search={{
                lens: activeLensId,
                accounts: activeLens.defaultAccounts,
                delay: activeLens.defaultDelayMonths,
              }}
              hash="boardroom-brief"
              className="font-mono text-xs uppercase tracking-[0.14em] text-signal underline decoration-line underline-offset-4 hover:decoration-signal"
            >
              Export {activeLens.label} Boardroom Brief →
            </Link>
          </div>
          <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {activeLens.architectureHighlights.map((item) => (
              <div key={item.title} className="border-t border-line pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal">
                  {item.tag}
                </p>
                <h2 className="mt-2 font-display text-xl font-normal text-ink">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Visual 4-Layer Architecture Explorer */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <ArchitectureExplorer />
        </div>
      </section>

      {/* Product Catalogue */}
      <section className="border-b border-line bg-paper-2/40">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:py-28">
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
                  <DetailsDrawer label="Read full details">
                    <p className="max-w-[65ch] text-sm leading-relaxed text-muted">{item.line}</p>
                    {item.id === "kyc" ? <CopyAddition block={onboardingJourney} className="mt-6" /> : null}
                  </DetailsDrawer>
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
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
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
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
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
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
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
