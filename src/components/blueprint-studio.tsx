import { useMemo, useState } from "react";
import { Code2, CreditCard, Landmark, Send, ShieldCheck } from "lucide-react";
import { blueprintCatalog } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const DEFAULT_SELECTED = ["current", "debit", "pay", "sme"];

const PRODUCT_META: Record<string, { badge: string; rails: string; limit: string }> = {
  current: { badge: "Deposit account", rails: "FPS · SEPA · CHAPS", limit: "Multi currency book" },
  savings: { badge: "Interest bearing", rails: "Internal sweep · FPS", limit: "Rule based tiers" },
  debit: { badge: "Card issuing", rails: "Scheme clearing", limit: "Real time velocity gate" },
  credit: { badge: "Revolving credit", rails: "Scheme clearing · DD", limit: "Policy limit envelope" },
  sme: { badge: "Commercial credit", rails: "CHAPS · Faster Payments", limit: "Dual control approval" },
  pay: { badge: "Cross border", rails: "SWIFT · SEPA · Local", limit: "FX corridor routing" },
  payroll: { badge: "Batch disbursement", rails: "BACS · FPS · SEPA", limit: "Dual sign off mandate" },
  embed: { badge: "Partner APIs", rails: "Webhooks · ISO 20022", limit: "Scoped institution key" },
};

export function BlueprintStudio() {
  const [institution, setInstitution] = useState("Meridian Commercial Bank");
  const [selected, setSelected] = useState<string[]>(DEFAULT_SELECTED);
  const [showJson, setShowJson] = useState(false);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id],
    );
  };

  const activeProducts = useMemo(
    () => blueprintCatalog.filter((p) => selected.includes(p.id)),
    [selected],
  );

  const blueprintJson = useMemo(
    () =>
      JSON.stringify(
        {
          institution: institution.trim() || "Your Bank",
          licence: "Institution held",
          ledger: "BLAKE3 append only · NUMERIC(24,8)",
          products: activeProducts.map((p) => ({
            id: p.id,
            name: p.name,
            rails: PRODUCT_META[p.id]?.rails ?? "Multi rail",
          })),
          governance: {
            aiMode: "advisory_only",
            ledgerWriteAccess: "deterministic_kernel_only",
            examinerReplay: true,
          },
        },
        null,
        2,
      ),
    [institution, activeProducts],
  );

  return (
    <div className="border border-line bg-paper text-ink">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-paper-2/70 px-5 py-5 sm:px-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
            Product catalogue studio
          </p>
          <h3 className="mt-1 font-display text-2xl font-normal sm:text-3xl">
            Configure a bank under your own brand.
          </h3>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setShowJson((v) => !v)}
          aria-expanded={showJson}
        >
          <Code2 className="size-4" aria-hidden="true" />
          {showJson ? "Hide blueprint JSON" : "View blueprint JSON"}
        </Button>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Controls */}
        <div className="border-b border-line p-5 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
          <label
            htmlFor="blueprint-bank-name"
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
          >
            Institution name
          </label>
          <input
            id="blueprint-bank-name"
            type="text"
            value={institution}
            onChange={(e) => setInstitution(e.target.value)}
            maxLength={48}
            className="mt-2 h-11 w-full border border-line bg-paper px-3.5 text-sm text-ink focus:border-ink focus:outline-none"
          />

          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Select governed products ({selected.length} active)
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {blueprintCatalog.map((item) => {
              const on = selected.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-pressed={on}
                  className={cn(
                    "flex min-h-11 items-center justify-between border px-3.5 py-2 text-left text-sm transition-colors",
                    on
                      ? "border-night bg-night text-night-fg"
                      : "border-line bg-paper text-muted hover:border-ink hover:text-ink",
                  )}
                >
                  <span>{item.name}</span>
                  <span
                    className={cn(
                      "font-mono text-[10px] uppercase",
                      on ? "text-night-signal" : "text-muted",
                    )}
                  >
                    {on ? "ON" : "OFF"}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-muted">
            Products issue as versioned blueprints on one append only ledger. Customers see
            your brand. Supervisors inspect one book.
          </p>
        </div>

        {/* Live visual "Your Bank" preview */}
        <div className="bg-night p-5 text-night-fg sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-night-line pb-4">
            <div className="flex items-center gap-2.5">
              <Landmark className="size-4 text-night-signal" aria-hidden="true" />
              <span className="font-display text-xl text-night-fg">
                {institution.trim() || "Your Bank"}
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 border border-night-line bg-night-2 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-night-muted">
              <ShieldCheck className="size-3.5 text-emerald-400" aria-hidden="true" />
              Licensed book · Single ledger
            </span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {activeProducts.map((item) => {
              const meta = PRODUCT_META[item.id] ?? {
                badge: "Governed product",
                rails: "Multi rail",
                limit: "Mandate controlled",
              };
              return (
                <div
                  key={item.id}
                  className="border border-night-line bg-night-2 p-4 transition-colors hover:border-night-muted/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-night-signal">
                      {meta.badge}
                    </span>
                    {item.id === "debit" || item.id === "credit" ? (
                      <CreditCard className="size-3.5 text-night-muted" aria-hidden="true" />
                    ) : (
                      <Send className="size-3.5 text-night-muted" aria-hidden="true" />
                    )}
                  </div>
                  <p className="mt-2 font-display text-lg text-night-fg">{item.name}</p>
                  <p className="mt-2 font-mono text-[11px] text-night-muted">{meta.rails}</p>
                  <p className="mt-1 text-xs text-night-muted/80">{meta.limit}</p>
                </div>
              );
            })}
          </div>

          {showJson ? (
            <div className="mt-6 border border-night-line bg-[#070f1d] p-4">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-night-muted">
                blueprint.json (illustrative schema)
              </p>
              <pre className="max-h-64 overflow-auto font-mono text-xs leading-relaxed text-night-fg/90">
                {blueprintJson}
              </pre>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
