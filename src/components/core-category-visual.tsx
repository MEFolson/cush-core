import { useState } from "react";
import { Check, Layers, Minus, ShieldCheck, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface CategoryRow {
  id: string;
  layer: string;
  legacy: { status: "weak"; summary: string };
  mutableCloud: { status: "partial"; summary: string };
  cushCore: { status: "strong"; summary: string };
}

const CATEGORY_ROWS: readonly CategoryRow[] = [
  {
    id: "ledger",
    layer: "Ledger state model",
    legacy: {
      status: "weak",
      summary: "Overnight batch files across separate product silos and manual suspense reconciliation.",
    },
    mutableCloud: {
      status: "partial",
      summary: "Mutable database rows updated in place with separate audit log tables bolted on afterwards.",
    },
    cushCore: {
      status: "strong",
      summary:
        "Append only double entry object ledger with exact NUMERIC(24,8) envelopes and zero silent row overwrites.",
    },
  },
  {
    id: "cryptography",
    layer: "Tamper evidence and cryptography",
    legacy: {
      status: "weak",
      summary: "Relies on database access controls and periodic manual sample audits.",
    },
    mutableCloud: {
      status: "partial",
      summary: "Database administrators or compromised credentials can alter historical records without breaking a hash chain.",
    },
    cushCore: {
      status: "strong",
      summary:
        "Quantum resistant BLAKE3 hash chains seal every entry to its parent with zero RSA anywhere in the stack.",
    },
  },
  {
    id: "ai",
    layer: "AI governance boundary",
    legacy: {
      status: "weak",
      summary: "External scripts and disconnected analytics unable to participate in real time workflows.",
    },
    mutableCloud: {
      status: "partial",
      summary: "Bolted on copilots or external orchestration layers without a deterministic ledger write boundary.",
    },
    cushCore: {
      status: "strong",
      summary:
        "Native advisory AI with verifiable traces and zero ledger write access; deterministic policy gates approve every posting.",
    },
  },
  {
    id: "rails",
    layer: "Multi rail global settlement",
    legacy: {
      status: "weak",
      summary: "Each payment scheme sits behind a separate middleware vendor and reconciliation schedule.",
    },
    mutableCloud: {
      status: "partial",
      summary: "API connectors route to external gateways while cards, treasury and domestic rails remain split.",
    },
    cushCore: {
      status: "strong",
      summary:
        "Domestic instant rails, cross border settlement, cards and treasury post directly onto one unified book.",
    },
  },
  {
    id: "cutover",
    layer: "Cutover and supervisory replay",
    legacy: {
      status: "weak",
      summary: "High risk weekend cutovers and weeks of manual data assembly for supervisory inspections.",
    },
    mutableCloud: {
      status: "partial",
      summary: "Faster API integration, yet supervisory replay still depends on trusting mutable database snapshots.",
    },
    cushCore: {
      status: "strong",
      summary:
        "Sidecar coexistence beside legacy rails with instant cryptographic replay and exportable verification receipts.",
    },
  },
];

export function CoreCategoryVisual() {
  const [selectedLayer, setSelectedLayer] = useState<string>("all");

  const visibleRows =
    selectedLayer === "all"
      ? CATEGORY_ROWS
      : CATEGORY_ROWS.filter((row) => row.id === selectedLayer);

  return (
    <div className="border border-line bg-paper">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-paper-2/70 px-5 py-4 sm:px-8">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
            <Layers className="size-3.5" aria-hidden="true" />
            Architectural category comparison
          </p>
          <h3 className="mt-1 font-display text-2xl font-normal text-ink">
            Why mutable row cloud cores still leave an audit gap
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter architectural layer">
          <button
            type="button"
            aria-label="Show all architectural layers"
            aria-pressed={selectedLayer === "all"}
            onClick={() => setSelectedLayer("all")}
            className={cn(
              "min-h-11 border px-3 font-mono text-[11px] transition-colors sm:min-h-9 sm:px-2.5",
              selectedLayer === "all"
                ? "border-night bg-night text-night-fg"
                : "border-line bg-paper text-muted hover:text-ink",
            )}
          >
            All layers
          </button>
          {CATEGORY_ROWS.map((row) => (
            <button
              key={row.id}
              type="button"
              aria-label={`Filter by ${row.layer}`}
              aria-pressed={selectedLayer === row.id}
              onClick={() => setSelectedLayer(row.id)}
              className={cn(
                "min-h-11 border px-3 font-mono text-[11px] transition-colors sm:min-h-9 sm:px-2.5",
                selectedLayer === row.id
                  ? "border-night bg-night text-night-fg"
                  : "border-line bg-paper text-muted hover:text-ink",
              )}
            >
              {row.layer.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Column headers */}
      <div className="hidden grid-cols-12 border-b border-line bg-paper-2/40 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] md:grid">
        <span className="col-span-3 text-muted">Architectural layer</span>
        <span className="col-span-3 pr-4 text-muted">Legacy stitched estate</span>
        <span className="col-span-3 pr-4 text-ink-soft">Mutable row cloud core</span>
        <span className="col-span-3 inline-flex items-center gap-1.5 text-signal">
          <ShieldCheck className="size-3.5" aria-hidden="true" />
          Cush Core (BLAKE3)
        </span>
      </div>

      <div className="divide-y divide-line">
        {visibleRows.map((row) => (
          <div
            key={row.id}
            className="grid gap-4 px-5 py-5 sm:px-6 md:grid-cols-12 md:gap-5"
          >
            <div className="md:col-span-3">
              <p className="font-display text-lg text-ink">{row.layer}</p>
            </div>

            <div className="md:col-span-3 md:pr-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted md:hidden">
                Legacy stitched estate
              </p>
              <div className="mt-1 flex items-start gap-2 md:mt-0">
                <X className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-muted">{row.legacy.summary}</p>
              </div>
            </div>

            <div className="md:col-span-3 md:pr-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft md:hidden">
                Mutable row cloud core
              </p>
              <div className="mt-1 flex items-start gap-2 md:mt-0">
                <Minus className="mt-0.5 size-4 shrink-0 text-ink-soft" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-ink-soft">{row.mutableCloud.summary}</p>
              </div>
            </div>

            <div className="border-l-2 border-signal/60 bg-paper-2/45 p-3 md:col-span-3 md:p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal md:hidden">
                Cush Core (BLAKE3)
              </p>
              <div className="mt-1 flex items-start gap-2 md:mt-0">
                <Check className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden="true" />
                <p className="text-sm font-medium leading-relaxed text-ink">
                  {row.cushCore.summary}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
