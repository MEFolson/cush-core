import { useState } from "react";
import { layers } from "@/lib/site";
import { cn } from "@/lib/utils";

const LAYER_META: Record<string, { tag: string; metric: string }> = {
  catalogue: { tag: "Interface & product layer", metric: "Governed blueprints · Your brand" },
  orchestration: { tag: "Advisory AI & policy gate", metric: "Zero ledger write access · Full trace" },
  ledger: { tag: "System of record", metric: "BLAKE3 append only · NUMERIC(24,8)" },
  rails: { tag: "Clearing & settlement", metric: "FPS · SEPA · Fedwire · SWIFT · CHAPS" },
};

export function ArchitectureExplorer() {
  const [active, setActive] = useState<(typeof layers)[number]["id"]>(layers[0].id);
  const layer = layers.find((l) => l.id === active) ?? layers[0];

  return (
    <div className="grid border border-line bg-paper text-ink lg:grid-cols-12">
      {/* Visual 4-layer stacked architecture diagram */}
      <div
        className="border-b border-line bg-night p-5 text-night-fg sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:border-night-line"
        role="tablist"
        aria-label="Platform architecture layers"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-night-signal">
          Interactive architecture stack
        </p>
        <p className="mt-2 text-xs text-night-muted">
          Select any layer to inspect its institutional boundary and controls.
        </p>

        <div className="mt-6 space-y-2.5">
          {layers.map((item, idx) => {
            const selected = item.id === active;
            const meta = LAYER_META[item.id] ?? { tag: "Layer", metric: "" };
            return (
              <div key={item.id}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  id={`layer-tab-${item.id}`}
                  aria-controls={`layer-panel-${item.id}`}
                  onClick={() => setActive(item.id)}
                  className={cn(
                    "group relative w-full border px-4 py-4 text-left transition-all duration-150",
                    selected
                      ? "border-paper bg-paper text-night shadow-sm"
                      : "border-night-line bg-night-2 text-night-fg hover:border-night-muted hover:bg-night-3",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "font-mono text-[11px] uppercase tracking-[0.14em]",
                        selected ? "text-signal font-medium" : "text-night-signal",
                      )}
                    >
                      Layer {item.index} · {meta.tag}
                    </span>
                    <span
                      className={cn(
                        "size-2 rounded-full",
                        selected ? "bg-signal" : "bg-night-line group-hover:bg-night-muted",
                      )}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 font-display text-xl leading-snug">{item.name}</p>
                  <p
                    className={cn(
                      "mt-1 font-mono text-[11px]",
                      selected ? "text-muted" : "text-night-muted",
                    )}
                  >
                    {meta.metric}
                  </p>
                </button>
                {idx < layers.length - 1 ? (
                  <div className="flex justify-center py-0.5" aria-hidden="true">
                    <span className="h-2.5 w-px bg-night-line" />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail panel */}
      <div
        role="tabpanel"
        id={`layer-panel-${layer.id}`}
        aria-labelledby={`layer-tab-${layer.id}`}
        className="flex flex-col justify-between px-6 py-8 sm:px-10 sm:py-12 lg:col-span-7"
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
            Layer {layer.index} · {layer.name}
          </p>
          <h3 className="mt-4 font-display text-3xl font-normal tracking-[-0.02em] sm:text-4xl">
            {layer.title}
          </h3>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted">{layer.body}</p>
          <ul className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
            {layer.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
                <span className="mt-2 h-px w-3 shrink-0 bg-signal" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 border-t border-line pt-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            One control plane · Four layers under one examination · Built in code v1
          </p>
        </div>
      </div>
    </div>
  );
}
