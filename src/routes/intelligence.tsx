import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { LedgerReplay } from "@/components/ledger-replay";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { ClosingCtaBand } from "@/components/closing-cta-band";
import { CopySection } from "@/components/copy-section";
import { agents } from "@/lib/site";
import { pageMeta } from "@/lib/page-meta";
import { DetailsDrawer } from "@/components/details-drawer";
import { governedAgents, intentAndExecution } from "@/lib/copy-v2";

const procedure = [
  { index: "01", name: "On ramp", role: "Deterministic intake", line: "The instruction arrives on a named scheme." },
  ...agents.map((agent, i) => ({
    index: String(i + 2).padStart(2, "0"),
    name: agent.name,
    role: "Advisory AI · Zero ledger write access",
    line: agent.title,
  })),
  { index: "06", name: "Off ramp", role: "BLAKE3 sealed settlement", line: "Settlement leaves only after the trace exists." },
];

export const Route = createFileRoute("/intelligence")({
  head: () =>
    pageMeta({
      title: "Control plane",
      description:
        "Risk, routing, reconciliation, and operations agents under your institutional mandate, with real BLAKE3 replay.",
      path: "/intelligence",
      image: "/og-intelligence.jpg",
      imageAlt: "Cush Core Governed Intelligence: Advisory AI with zero ledger write access",
    }),
  component: IntelligencePage,
});

function IntelligencePage() {
  return (
    <SiteShell>
      <PageIntro
        folio="03"
        kicker="Control plane"
        title="Agents, under your mandate."
        lead="Cush Core is AI native. Risk, routing, reconciliation, and first line operations run as advisory agents inside policy you write. Nothing material happens that cannot be replayed."
      />

      {/* Hard Architectural Boundary Callout */}
      <section className="border-b border-night-line bg-night text-night-fg">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-night-signal">
              <ShieldCheck className="size-4 text-emerald-400" aria-hidden="true" />
              Hard architectural boundary · AI is advisory only
            </p>
            <h2 className="mt-3 font-display text-2xl font-normal sm:text-3xl">
              AI reads the intent. The deterministic ledger keeps the promise.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-night-muted lg:col-span-4">
            Advisory agents propose risk scores, routes, and exception resolutions. They never
            hold write credentials to the append only BLAKE3 ledger.
          </p>
        </div>
      </section>

      <CopySection block={intentAndExecution} />

      {/* Visual 6-Station Instruction Pipeline */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">Procedure</p>
            <h2 className="mt-4 font-display text-3xl font-normal">One instruction, six stations.</h2>
            <p className="mt-4 max-w-[48ch] text-sm leading-relaxed text-muted">
              Generic models are widely available. The advantage here is the institution&apos;s data,
              its policy, and a governed loop that can score, route, flag, or resolve, then show
              its work.
            </p>
            <DetailsDrawer className="mt-4">
              <p className="max-w-[48ch] text-sm leading-relaxed text-muted">
                Not a chatbot on yesterday&apos;s ledger. Governed agents that weigh trade offs inside
                consent and regulatory boundaries, with every decision replayable for the supervisor
                the same afternoon.
              </p>
            </DetailsDrawer>
          </div>
          <ol className="space-y-3 lg:col-span-7">
            {procedure.map((step) => (
              <li
                key={step.index}
                className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line px-1 py-5"
              >
                <span className="font-mono text-xs text-signal">{step.index}</span>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-xl text-ink">{step.name}</p>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      {step.role}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{step.line}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Dark Navy Band: Live Real-BLAKE3 Six Station Replay */}
      <section className="border-b border-night-line bg-night py-20 text-night-fg lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-8 max-w-[62ch]">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-night-signal">
              Live cryptographic replay
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal sm:text-4xl">
              Step through a six station BLAKE3 trace.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-night-muted">
              Every station below computes a genuine 64 character BLAKE3 hash chained to its
              parent block directly in your browser.
            </p>
          </div>
          <LedgerReplay />
        </div>
      </section>

      {/* Agent specifications */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">Agents</p>
          <h2 className="mt-4 max-w-[18ch] font-display text-3xl font-normal">Policy stays with the bank.</h2>
        </div>
        <div className="mx-auto max-w-6xl">
          {agents.map((agent) => (
            <article key={agent.id} className="border-b border-line">
              <details className="group/item details-drawer">
                <summary className="grid min-h-14 cursor-pointer list-none gap-3 px-5 py-8 sm:px-8 lg:grid-cols-12 lg:gap-8 [&::-webkit-details-marker]:hidden">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal lg:col-span-3">
                    {agent.name}
                  </p>
                  <h3 className="font-display text-2xl font-normal lg:col-span-7">{agent.title}</h3>
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-signal lg:col-span-2 lg:justify-end">
                    <span aria-hidden="true" className="text-sm leading-none transition-transform duration-150 group-open/item:rotate-45">+</span>
                    <span className="group-open/item:hidden">Read full details</span>
                    <span className="hidden group-open/item:inline">Hide details</span>
                  </span>
                </summary>
                <div className="details-drawer-body px-5 pb-8 sm:px-8 lg:grid lg:grid-cols-12 lg:gap-8">
                  <p className="max-w-[65ch] text-sm leading-relaxed text-muted lg:col-span-9 lg:col-start-4">{agent.body}</p>
                </div>
              </details>
            </article>
          ))}
        </div>
      </section>

      <CopySection block={governedAgents} />

      <ClosingCtaBand
        eyebrow="Control plane session"
        title="Inspect the advisory AI boundary live."
        body="See how risk, routing, reconciliation and operations agents run inside your bank’s own policy boundaries without ever touching ledger write keys."
        secondaryHref="/sandbox"
        secondaryLabel="Open interactive sandbox"
      />
    </SiteShell>
  );
}
