import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PRESETS = [
  { label: "Regional bank · 250k", accounts: 250_000 },
  { label: "Challenger · 1M", accounts: 1_000_000 },
  { label: "Tier 1 bank · 5M", accounts: 5_000_000 },
  { label: "National scale · 10M", accounts: 10_000_000 },
] as const;

const LEGACY_MONTHLY_USD = 25;
const CUSH_MONTHLY_USD = 1;

function formatUsd(amount: number) {
  if (amount >= 1_000_000_000) {
    return `$${(amount / 1_000_000_000).toFixed(2)}B`;
  }
  if (amount >= 1_000_000) {
    return `$${(amount / 1_000_000).toFixed(1)}M`;
  }
  return `$${amount.toLocaleString("en-US")}`;
}

function formatAccounts(n: number) {
  if (n >= 1_000_000) {
    const m = n / 1_000_000;
    return `${Number.isInteger(m) ? m : m.toFixed(1)}M`;
  }
  return `${Math.round(n / 1_000)}k`;
}

export function CostModelSlider() {
  const [accounts, setAccounts] = useState(1_000_000);

  const legacyAnnual = accounts * LEGACY_MONTHLY_USD * 12;
  const cushAnnual = accounts * CUSH_MONTHLY_USD * 12;
  const annualDelta = legacyAnnual - cushAnnual;

  return (
    <div className="border border-night-line bg-night text-night-fg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-night-line bg-night-2 px-5 py-4 sm:px-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-night-signal">
            Operating cost model
          </p>
          <h3 className="mt-1 font-display text-2xl font-normal text-night-fg">
            Legacy core estate vs Cush Core illustrative model
          </h3>
        </div>
        <span className="border border-night-line bg-night px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-night-muted">
          Illustrative model · Going into production in 2027
        </span>
      </div>

      <div className="p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <label htmlFor="account-volume-slider" className="text-sm text-night-muted">
            Institution active accounts
          </label>
          <p className="font-display text-3xl text-night-fg">
            {formatAccounts(accounts)} accounts
          </p>
        </div>

        <input
          id="account-volume-slider"
          type="range"
          min={100_000}
          max={10_000_000}
          step={100_000}
          value={accounts}
          onChange={(e) => setAccounts(Number(e.target.value))}
          className="mt-4 h-2 w-full cursor-pointer appearance-none bg-night-3 accent-[#f5f2eb]"
          aria-label="Institution active accounts"
        />

        <div className="mt-4 flex flex-wrap gap-2">
          {PRESETS.map((preset) => {
            const on = accounts === preset.accounts;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setAccounts(preset.accounts)}
                className={cn(
                  "min-h-9 border px-3 font-mono text-xs transition-colors",
                  on
                    ? "border-paper bg-paper text-night font-medium"
                    : "border-night-line bg-night-2 text-night-muted hover:text-night-fg",
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="border border-night-line bg-night-2 p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-night-muted">
              Legacy retail core benchmark
            </p>
            <p className="mt-3 font-display text-3xl text-night-fg">
              {formatUsd(legacyAnnual)}
              <span className="font-sans text-sm text-night-muted"> / yr</span>
            </p>
            <p className="mt-2 text-xs text-night-muted">
              At approx. $25+ per customer per month across stitched vendor stacks
            </p>
          </div>

          <div className="border border-night-line bg-night-2 p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-night-signal">
              Cush Core illustrative model
            </p>
            <p className="mt-3 font-display text-3xl text-night-fg">
              {formatUsd(cushAnnual)}
              <span className="font-sans text-sm text-night-muted"> / yr</span>
            </p>
            <p className="mt-2 text-xs text-night-muted">
              At approx. $1 per customer per month on one licensable architecture
            </p>
          </div>

          <div className="border border-emerald-500/40 bg-emerald-950/30 p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald-300">
              Illustrative annual delta
            </p>
            <p className="mt-3 font-display text-3xl text-emerald-200">
              {formatUsd(annualDelta)}
              <span className="font-sans text-sm text-emerald-300/80"> / yr</span>
            </p>
            <p className="mt-2 text-xs text-night-muted">
              Commercial model only, not guaranteed or reported live savings
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-night-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[60ch] text-xs leading-relaxed text-night-muted">
            Figures are an illustrative commercial model for Cush Core, which is built in code v1
            and going into production in 2027. Exact licensing terms are set in the principal briefing.
          </p>
          <Button asChild variant="invert" size="sm">
            <Link to="/briefing">Review commercial model in briefing</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
