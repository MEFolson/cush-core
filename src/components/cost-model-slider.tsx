import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DetailsDrawer } from "@/components/details-drawer";
import { cn } from "@/lib/utils";
import {
  EXECUTIVE_LENSES,
  computeIllustrativeEconomics,
  formatAccountsCompact,
  formatUsdCompact,
  type ExecutiveLensId,
} from "@/lib/executive-lens";

const PRESETS = [
  { label: "Regional bank · 250k", accounts: 250_000 },
  { label: "Challenger · 1M", accounts: 1_000_000 },
  { label: "Tier 1 bank · 5M", accounts: 5_000_000 },
  { label: "National scale · 10M", accounts: 10_000_000 },
] as const;

interface CostModelSliderProps {
  lens?: ExecutiveLensId;
  headingLevel?: "h2" | "h3";
}

export function CostModelSlider({ lens = "cto", headingLevel = "h3" }: CostModelSliderProps) {
  const Heading = headingLevel;
  const lensConfig = EXECUTIVE_LENSES[lens];
  const [accounts, setAccounts] = useState(lensConfig.defaultAccounts);
  const [delayMonths, setDelayMonths] = useState(lensConfig.defaultDelayMonths);

  useEffect(() => {
    setAccounts(EXECUTIVE_LENSES[lens].defaultAccounts);
    setDelayMonths(EXECUTIVE_LENSES[lens].defaultDelayMonths);
  }, [lens]);

  const econ = computeIllustrativeEconomics(accounts, delayMonths);

  return (
    <div className="border border-night-line bg-night text-night-fg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-night-line bg-night-2 px-5 py-4 sm:px-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-night-signal">
            Operating cost and Cost of Delay model · {lensConfig.label} defaults
          </p>
          <Heading className="mt-1 font-display text-2xl font-normal text-night-fg">
            Legacy core estate vs Cush Core illustrative model
          </Heading>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-night-muted">
          Illustrative model · Going into production in 2027
        </span>
      </div>

      <div className="p-5 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <label htmlFor="account-volume-slider" className="text-sm text-night-muted">
                Institution active accounts
              </label>
              <p className="font-display text-3xl text-night-fg">
                {formatAccountsCompact(accounts)} accounts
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
              className="mt-2 h-11 w-full cursor-pointer appearance-none bg-transparent py-4 accent-[#f5f2eb] [&::-moz-range-track]:h-2 [&::-moz-range-track]:bg-night-3 [&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:bg-night-3 [&::-webkit-slider-thumb]:-mt-1"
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
                      "min-h-11 border px-3 font-mono text-xs transition-colors sm:min-h-9",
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
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <label htmlFor="delay-months-slider" className="text-sm text-night-muted">
                Illustrative modernisation delay window
              </label>
              <p className="font-display text-3xl text-night-fg">
                {delayMonths} months
              </p>
            </div>

            <input
              id="delay-months-slider"
              type="range"
              min={6}
              max={36}
              step={3}
              value={delayMonths}
              onChange={(e) => setDelayMonths(Number(e.target.value))}
              className="mt-2 h-11 w-full cursor-pointer appearance-none bg-transparent py-4 accent-[#d96b6b] [&::-moz-range-track]:h-2 [&::-moz-range-track]:bg-night-3 [&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:bg-night-3 [&::-webkit-slider-thumb]:-mt-1"
              aria-label="Illustrative modernisation delay window in months"
            />

            <DetailsDrawer className="mt-3" tone="night" label="View technical notes" hideLabel="Hide technical notes">
              <p className="max-w-[60ch] text-xs leading-relaxed text-night-muted">
                Quantifies the illustrative cumulative run cost gap accrued while deferring legacy
                estate consolidation. All figures are illustrative modelling assumptions rather than
                guaranteed savings or live client metrics.
              </p>
            </DetailsDrawer>
          </div>
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="border-t border-night-line pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-night-muted">
              Your bank's running cost today
            </p>
            <p className="mt-3 font-display text-3xl text-night-fg">
              {formatUsdCompact(econ.legacyAnnual)}
              <span className="font-sans text-sm text-night-muted"> / yr</span>
            </p>
            <p className="mt-2 text-xs text-night-muted">
              Illustrative $25 per active account per month across stitched core and middleware.
            </p>
          </div>

          <div className="border-t border-night-line pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-night-muted">
              Your bank's running cost on Cush Core
            </p>
            <p className="mt-3 font-display text-3xl text-[#86efac]">
              {formatUsdCompact(econ.cushAnnual)}
              <span className="font-sans text-sm text-night-muted"> / yr</span>
            </p>
            <p className="mt-2 text-xs text-night-muted">
              What your bank would spend each year to run its core on Cush Core, at about $1 per active account per month. It includes the Cush Core licence. It is not Cush's price.
            </p>
          </div>

          <div className="border-t border-night-line pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-night-muted">
              Illustrative annual delta
            </p>
            <p className="mt-3 font-display text-3xl text-night-fg">
              {formatUsdCompact(econ.annualDelta)}
              <span className="font-sans text-sm text-night-muted"> / yr</span>
            </p>
            <p className="mt-2 text-xs text-night-muted">
              Annualised illustrative difference before institution specific migration scope.
            </p>
          </div>

          <div className="border-t border-night-signal/60 pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-night-signal">
              Illustrative Cost of Delay ({delayMonths} mo)
            </p>
            <p className="mt-3 font-display text-3xl text-night-fg">
              {formatUsdCompact(econ.costOfDelay)}
            </p>
            <p className="mt-2 text-xs text-night-muted">
              Illustrative cumulative run cost difference over {delayMonths} months of deferral.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-night-line pt-6">
          <p className="max-w-[60ch] text-xs leading-relaxed text-night-muted">
            Carry these illustrative parameters directly into a print ready executive summary for
            your board, technology committee or supervisory review.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="invert">
              <Link
                to="/briefing"
                search={{ lens, accounts, delay: delayMonths }}
                hash="boardroom-brief"
              >
                <FileText className="size-4" aria-hidden="true" />
                Generate Boardroom Brief
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
