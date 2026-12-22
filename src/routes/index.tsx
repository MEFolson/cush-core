import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, ChevronUp, FileText, ShieldCheck } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { QuickProofWalkthrough } from "@/components/quick-proof-walkthrough";
import { CoreCategoryVisual } from "@/components/core-category-visual";
import { TamperDemo } from "@/components/tamper-demo";
import { CostModelSlider } from "@/components/cost-model-slider";
import { RailMesh } from "@/components/rail-mesh";
import { CompareTable } from "@/components/compare-table";
import { PrincipalsBand } from "@/components/principals-band";
import { ClosingCtaBand } from "@/components/closing-cta-band";
import { ScrollReveal } from "@/components/scroll-reveal";
import {
  EXECUTIVE_LENSES,
  EXECUTIVE_LENS_LIST,
  parseExecutiveLens,
  type ExecutiveLensId,
} from "@/lib/executive-lens";
import { cn } from "@/lib/utils";
import { pageMeta } from "@/lib/page-meta";
import { furtherReading } from "@/lib/site";
import { biggestSecretInBanking as latestArticle } from "@/lib/articles";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { lens?: ExecutiveLensId } => ({
    lens:
      search.lens === "cto" || search.lens === "cfo" || search.lens === "investor"
        ? search.lens
        : undefined,
  }),
  head: () =>
    pageMeta({
      title: "Cush Core · The immutable, quantum resistant core for global banks",
      description:
        "Licensable AI native core banking going into production in 2027. Products, governed AI, an append only BLAKE3 ledger and global payment rails under one roof.",
      path: "/",
      image: "/og-home.jpg",
      imageAlt: "Cush Core: The immutable, quantum resistant core for global banks",
    }),
  component: Home,
});

function Home() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const [localLens, setLocalLens] = useState<ExecutiveLensId>(() => parseExecutiveLens(search.lens));
  const [showFullCompare, setShowFullCompare] = useState(false);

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
      {/* Hero with Executive Lens Switcher & 30 Second Proof Walkthrough */}
      <section className="relative overflow-hidden border-b border-line bg-paper text-ink">
        <div className="mx-auto grid max-w-6xl lg:grid-cols-12">
          <div className="px-5 py-12 sm:px-8 sm:py-16 lg:col-span-7 lg:py-20 lg:pr-10">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
              Licensable AI native core banking · Going into production in 2027
            </p>

            {/* 3 Way Executive Lens Toggle */}
            <div className="mt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                Choose your executive lens
              </p>
              <div
                className="mt-2 inline-flex flex-wrap gap-1.5"
                role="tablist"
                aria-label="Executive lens switcher"
              >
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
                        "min-h-9 border px-3 font-mono text-xs transition-colors",
                        active
                          ? "border-night bg-night text-night-fg font-medium"
                          : "border-line bg-paper-2/60 text-muted hover:border-ink hover:text-ink",
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 h-px w-12 bg-signal" aria-hidden="true" />
            <h1 className="mt-5 max-w-[16ch] font-display text-4xl font-normal leading-[1.04] sm:text-6xl">
              The immutable, quantum resistant core for global banks.
            </h1>
            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted sm:text-lg">
              {activeLens.heroFocus}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild size="lg">
                <Link to="/briefing" search={{ lens: activeLensId }}>
                  Book a principal briefing
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link
                  to="/briefing"
                  search={{
                    lens: activeLensId,
                    accounts: activeLens.defaultAccounts,
                    delay: activeLens.defaultDelayMonths,
                  }}
                  hash="boardroom-brief"
                >
                  <FileText className="size-4" aria-hidden="true" />
                  Generate Boardroom Brief
                </Link>
              </Button>
            </div>

            <p className="mt-6 text-sm text-muted">
              New essay:{" "}
              <Link
                to={latestArticle.href}
                className="font-medium text-ink underline decoration-signal underline-offset-4 hover:text-signal"
              >
                Read &ldquo;{latestArticle.title}&rdquo;
              </Link>
            </p>
          </div>

          {/* Right Column: Interactive 30 Second Proof Above the Fold */}
          <div className="relative flex flex-col justify-between border-t border-line bg-night p-5 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
            <QuickProofWalkthrough lens={activeLensId} />
            <div className="mt-5 border-t border-night-line pt-4 text-night-fg">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-night-fg">
                  <ShieldCheck className="size-3.5 text-[#86efac]" aria-hidden="true" />
                  Zero RSA · BLAKE3 hash chains
                </span>
                <Link
                  to="/platform"
                  search={{ lens: activeLensId }}
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-night-signal hover:text-night-fg"
                >
                  Platform →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lens Tuned 4 Stat Executive Proof Strip */}
      <section className="border-b border-night-line bg-night text-night-fg" aria-label="Institutional proof">
        <div className="mx-auto grid max-w-6xl divide-y divide-night-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {activeLens.proofStats.map((stat) => (
            <div key={stat.label} className="px-5 py-7 sm:px-7">
              <p className="font-display text-3xl font-normal text-night-fg sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-night-signal">
                {stat.label}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-night-muted">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Lens Tuned Architecture Depth Strip */}
      <section className="border-b border-line bg-paper-2/50 text-ink">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
              Architecture priorities for {activeLens.label}
            </p>
            <Link
              to="/platform"
              search={{ lens: activeLensId }}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink underline decoration-line underline-offset-4 hover:decoration-signal"
            >
              Inspect full four layer stack →
            </Link>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {activeLens.architectureHighlights.map((item) => (
              <div key={item.title} className="border border-line bg-paper p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal">
                  {item.tag}
                </p>
                <h2 className="mt-2 font-display text-xl font-normal text-ink">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Level Visual: Legacy vs Mutable Row Cloud Cores vs Cush Core */}
      <section className="border-b border-line bg-paper text-ink">
        <ScrollReveal className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
                Architectural thesis
              </p>
              <h2 className="mt-4 font-display text-3xl font-normal leading-tight sm:text-5xl">
                Beyond stitched estates and mutable row cloud cores.
              </h2>
            </div>
            <p className="max-w-[58ch] text-base leading-relaxed text-muted lg:col-span-6">
              Modernising from forty legacy vendors to a cloud database with mutable rows still
              leaves audit logs bolted on after the fact. Cush Core seals every balance change into
              an append only, quantum resistant BLAKE3 ledger governed by deterministic policy.
            </p>
          </div>

          <div className="mt-10">
            <CoreCategoryVisual />
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => setShowFullCompare((v) => !v)}
              aria-expanded={showFullCompare}
              className="inline-flex min-h-10 items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-signal hover:text-ink"
            >
              {showFullCompare ? (
                <>
                  <ChevronUp className="size-4" aria-hidden="true" />
                  Hide full 6 point institutional matrix
                </>
              ) : (
                <>
                  <ChevronDown className="size-4" aria-hidden="true" />
                  Expand full 6 point institutional matrix
                </>
              )}
            </button>
            {showFullCompare ? (
              <div className="mt-6">
                <CompareTable />
              </div>
            ) : null}
          </div>
        </ScrollReveal>
      </section>

      {/* Dark Navy Interactive Showpiece Band: Unified Multi Rail Settlement & BLAKE3 Tamper Simulator */}
      <section className="relative overflow-hidden border-b border-night-line bg-night text-night-fg">
        <div className="pointer-events-none absolute inset-0 opacity-15">
          <img
            src="/images/corridor-night.webp"
            alt=""
            width={1600}
            height={900}
            loading="lazy"
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-night via-night/90 to-night" />
        </div>

        <ScrollReveal className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="mb-8 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-night-signal">
                Interactive proof · Quantum resistant BLAKE3
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal leading-tight sm:text-4xl">
                Pick two global financial centres, run a batch and test tamper detection.
              </h2>
            </div>
            <p className="max-w-[52ch] text-sm leading-relaxed text-night-muted lg:col-span-5">
              Simulate multi rail settlement onto one double entry book, trigger an insider edit or
              weekend cutover failure, and export a real BLAKE3 JSON verification receipt directly
              from your browser.
            </p>
          </div>

          <TamperDemo compact />

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-night-line pt-5">
            <p className="text-sm text-night-muted">
              Want the full five step control plane walkthrough and interactive rail mesh?
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="invert" size="sm">
                <Link to="/sandbox">Open full Sandbox</Link>
              </Button>
              <Button asChild variant="nightOutline" size="sm">
                <Link to="/intelligence">Replay an instruction</Link>
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Restored RailMesh + Configure a Licence teaser */}
      <section className="border-b border-line bg-paper text-ink">
        <ScrollReveal className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
                Multi rail connectivity
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal leading-tight sm:text-4xl">
                Every rail settles onto one book.
              </h2>
            </div>
            <p className="max-w-[56ch] text-sm leading-relaxed text-muted lg:col-span-6">
              Faster Payments, SEPA, Fedwire, SWIFT, CHAPS, TARGET2 and local instant schemes
              post directly into the same immutable ledger under your institution&apos;s routing
              and dual control rules.
            </p>
          </div>

          <div className="mt-10">
            <RailMesh />
          </div>

          {/* Configure a licence teaser card */}
          <div className="mt-10 grid gap-6 border border-line bg-paper-2/70 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
                Product catalogue studio
              </p>
              <h3 className="mt-2 font-display text-2xl font-normal sm:text-3xl">
                Configure a licence under your bank&apos;s own brand in minutes.
              </h3>
              <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted">
                Toggle current accounts, debit and credit cards, SME lending, cross border payments
                and payroll on one governed blueprint. Customers see your brand. Examiners see one book.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Button asChild size="lg">
                <Link to="/platform" search={{ lens: activeLensId }}>
                  Configure a product blueprint
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Operating Cost & Cost of Delay Model Slider */}
      <section className="border-b border-line bg-paper-2/50 py-16 lg:py-20">
        <ScrollReveal className="mx-auto max-w-6xl px-5 sm:px-8">
          <CostModelSlider lens={activeLensId} />
        </ScrollReveal>
      </section>

      {/* Principals Credibility Band */}
      <PrincipalsBand />

      {/* Insights & Further Examination */}
      <section className="border-b border-line bg-paper text-ink">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
                Featured insight
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal leading-tight">
                {latestArticle.title}
              </h2>
              <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-muted">
                {latestArticle.standfirst}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild>
                  <Link to={latestArticle.href}>Read essay</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/insights">All insights</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
                Further examination
              </p>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {furtherReading.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 py-4 transition-colors hover:text-signal"
                    >
                      <span className="font-mono text-xs text-signal">{item.index}</span>
                      <div>
                        <p className="font-display text-xl text-ink group-hover:text-signal">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-sm text-muted">{item.line}</p>
                      </div>
                      <ArrowRight
                        className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-signal"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Navy Closing Memorandum */}
      <ClosingCtaBand
        eyebrow="Private walkthrough"
        title="Sit down with the principals."
        body="A private working session on the Cush Core control plane for bank CIOs, CISOs, heads of payments, regulators, central banks and banking infrastructure investors. Not a waitlist. A principal replies directly."
        secondaryHref="/sandbox"
        secondaryLabel="Open interactive sandbox"
      />
    </SiteShell>
  );
}
