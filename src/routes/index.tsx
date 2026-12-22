import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, ChevronUp, ShieldCheck } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { LedgerField } from "@/components/ledger-field";
import { TamperDemo } from "@/components/tamper-demo";
import { CostModelSlider } from "@/components/cost-model-slider";
import { RailMesh } from "@/components/rail-mesh";
import { CompareTable } from "@/components/compare-table";
import { PrincipalsBand } from "@/components/principals-band";
import { ClosingCtaBand } from "@/components/closing-cta-band";
import { pageMeta } from "@/lib/page-meta";
import { furtherReading, site } from "@/lib/site";
import { biggestSecretInBanking as latestArticle } from "@/lib/articles";

export const Route = createFileRoute("/")({
  head: () =>
    pageMeta({
      title: "Cush Core · The immutable, quantum resistant core for global banks",
      description:
        "Licensable AI native core banking going into production in 2027. Products, governed AI, an append only BLAKE3 ledger and global payment rails under one roof.",
    }),
  component: Home,
});

const PROOF_STATS = [
  {
    value: "One book",
    label: "Single ledger",
    detail: "Accounts, cards, treasury and global payment rails settled on a single double entry ledger.",
  },
  {
    value: "BLAKE3",
    label: "Quantum resistant ledger",
    detail: "Append only object ledger with zero RSA anywhere in the stack",
  },
  {
    value: "~$1 vs $25+",
    label: "Illustrative monthly cost",
    detail: "Illustrative Cush Core model per customer per month vs legacy retail bank benchmarks",
  },
  {
    value: "2027",
    label: "Production target",
    detail: "Licensable global core, built in code v1, sidecar coexistence from day one",
  },
] as const;

const CONTRAST_ROWS = [
  {
    dimension: "The ledger",
    oldWorld: "Mutable database rows with a separate audit log bolted on top. Records can be overwritten from the inside.",
    cushCore: "Immutable, quantum resistant BLAKE3 hash chain per customer, account and contract. The book itself is the cryptographic proof.",
  },
  {
    dimension: "Cost to serve",
    oldWorld: "Approx. $25+ per customer per month across forty stitched vendor licences, hubs and reconciliation teams.",
    cushCore: "Illustrative model of approx. $1 per customer per month on one licensable architecture, going into production in 2027.",
  },
  {
    dimension: "Speed to launch",
    oldWorld: "Multi year change programmes and weekend cutover risk every time a bank launches a new product or corridor.",
    cushCore: "Versioned product blueprints configured rapidly, running sidecar beside incumbent cores from day one.",
  },
] as const;

function Home() {
  const [showFullCompare, setShowFullCompare] = useState(false);

  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-paper text-ink">
        <div className="mx-auto grid max-w-6xl lg:grid-cols-12">
          <div className="px-5 py-14 sm:px-8 sm:py-20 lg:col-span-7 lg:py-24 lg:pr-12">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
              Licensable AI native core banking · Going into production in 2027
            </p>
            <div className="mt-5 h-px w-12 bg-signal" aria-hidden="true" />
            <h1 className="mt-6 max-w-[16ch] font-display text-4xl font-normal leading-[1.04] sm:text-6xl">
              The immutable, quantum resistant core for global banks.
            </h1>
            <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-muted sm:text-lg">
              Most banking ledgers can still be overwritten from the inside. Cush Core puts
              products, governed AI, an append only BLAKE3 ledger and global payment rails
              under one roof, designed for banks, payment institutions and central banks worldwide.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild size="lg">
                <Link to="/briefing">Book a principal briefing</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/sandbox">Try the tamper demo</Link>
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

          <div className="relative flex flex-col border-t border-line bg-night lg:col-span-5 lg:border-l lg:border-t-0">
            <div className="relative min-h-[340px] flex-1 lg:min-h-[460px]">
              <LedgerField className="absolute inset-0 size-full" />

            </div>
            <div className="border-t border-night-line bg-night-2 px-5 py-4 text-night-fg">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-night-fg">
                  <ShieldCheck className="size-3.5 text-emerald-400" aria-hidden="true" />
                  Zero RSA · BLAKE3 hash chains
                </span>
                <Link
                  to="/platform"
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-night-signal underline underline-offset-4 hover:text-night-fg"
                >
                  Inspect 4 layers
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Stat Executive Proof Strip */}
      <section className="border-b border-night-line bg-night text-night-fg" aria-label="Institutional proof">
        <div className="mx-auto grid max-w-6xl divide-y divide-night-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {PROOF_STATS.map((stat) => (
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

      {/* One architecture, not forty vendors */}
      <section className="border-b border-line bg-paper text-ink">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
                Architectural thesis
              </p>
              <h2 className="mt-4 font-display text-3xl font-normal leading-tight sm:text-5xl">
                One architecture, not forty vendors.
              </h2>
            </div>
            <p className="max-w-[58ch] text-base leading-relaxed text-muted lg:col-span-6">
              Banks spent a decade stitching together a domestic core, a payments hub, a card
              processor and a separate audit log bolted on top. Every new product meant another
              vendor, another reconciliation and another point of failure.
            </p>
          </div>

          <div className="mt-10 divide-y divide-line border border-line bg-paper">
            <div className="hidden grid-cols-12 bg-paper-2/80 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted md:grid">
              <span className="col-span-2">Dimension</span>
              <span className="col-span-5 pr-6">Old world (stitched estate)</span>
              <span className="col-span-5 text-signal">Cush Core</span>
            </div>
            {CONTRAST_ROWS.map((row) => (
              <div key={row.dimension} className="grid gap-4 px-5 py-6 sm:px-6 md:grid-cols-12 md:gap-6">
                <p className="font-display text-xl text-ink md:col-span-2">{row.dimension}</p>
                <div className="md:col-span-5 md:pr-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted md:hidden">
                    Old world
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted md:mt-0">{row.oldWorld}</p>
                </div>
                <div className="md:col-span-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal md:hidden">
                    Cush Core
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-ink md:mt-0">
                    {row.cushCore}
                  </p>
                </div>
              </div>
            ))}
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
        </div>
      </section>

      {/* Dark Navy Interactive Showpiece Band: Tamper vs Immutable BLAKE3 Ledger */}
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

        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="mb-8 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-night-signal">
                Interactive proof · Quantum resistant BLAKE3
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal leading-tight sm:text-4xl">
                Don&apos;t take a slide deck&apos;s word for it. Try to tamper with the ledger.
              </h2>
            </div>
            <p className="max-w-[52ch] text-sm leading-relaxed text-night-muted lg:col-span-5">
              Click below to simulate an insider altering a £50.00 deposit in place, then watch
              the BLAKE3 hash chain detect the break immediately and restore integrity via an
              append only reversal.
            </p>
          </div>

          <TamperDemo compact />

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-night-line pt-5">
            <p className="text-sm text-night-muted">
              Want to inspect the six station advisory AI and ledger replay?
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
        </div>
      </section>

      {/* Restored RailMesh + Configure a Licence teaser */}
      <section className="border-b border-line bg-paper text-ink">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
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
                <Link to="/platform">
                  Configure a product blueprint
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Cost Model Slider */}
      <section className="border-b border-line bg-paper-2/50 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <CostModelSlider />
        </div>
      </section>

      {/* Principals Credibility Band */}
      <PrincipalsBand />

      {/* Insights Spotlight & Deep Dive Index */}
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
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                {latestArticle.byline}
              </p>
              <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-muted">
                {latestArticle.standfirst}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild variant="outline">
                  <Link to={latestArticle.href}>Read the article</Link>
                </Button>
                <Button asChild variant="ghost">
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
