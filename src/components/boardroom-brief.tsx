import { useState } from "react";
import { Download, Printer, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  EXECUTIVE_LENSES,
  EXECUTIVE_LENS_LIST,
  computeIllustrativeEconomics,
  formatAccountsCompact,
  formatUsdCompact,
  type ExecutiveLensId,
} from "@/lib/executive-lens";

interface BoardroomBriefProps {
  initialLens: ExecutiveLensId;
  initialAccounts?: number;
  initialDelay?: number;
  onLensChange?: (lens: ExecutiveLensId) => void;
}

export function BoardroomBrief({
  initialLens,
  initialAccounts,
  initialDelay,
  onLensChange,
}: BoardroomBriefProps) {
  const [lens, setLens] = useState<ExecutiveLensId>(initialLens);
  const [accounts, setAccounts] = useState<number>(
    initialAccounts ?? EXECUTIVE_LENSES[initialLens].defaultAccounts,
  );
  const [delayMonths, setDelayMonths] = useState<number>(
    initialDelay ?? EXECUTIVE_LENSES[initialLens].defaultDelayMonths,
  );
  const [institutionName, setInstitutionName] = useState<string>("");

  const config = EXECUTIVE_LENSES[lens];
  const econ = computeIllustrativeEconomics(accounts, delayMonths);

  function selectLens(next: ExecutiveLensId) {
    setLens(next);
    setAccounts(EXECUTIVE_LENSES[next].defaultAccounts);
    setDelayMonths(EXECUTIVE_LENSES[next].defaultDelayMonths);
    onLensChange?.(next);
  }

  function handleDownloadMarkdown() {
    const orgLabel = institutionName.trim() || "Institutional Committee Review";
    const lines = [
      `# Cush Core Executive Boardroom Brief: ${orgLabel}`,
      "",
      `Prepared for lens: ${config.label} (${config.audience})`,
      "Status: Licensable AI native core banking software going into production in 2027.",
      "Disclaimer: All operating cost and Cost of Delay figures below are illustrative models rather than live client metrics.",
      "",
      "## Executive Thesis",
      config.boardroomThesis,
      "",
      "## Key Architectural Pillars",
      ...config.boardroomBullets.map((b) => `* ${b}`),
      "",
      "## Illustrative Operating Economics Model",
      `* Active accounts modelled: ${formatAccountsCompact(econ.accounts)}`,
      `* Your bank's running cost today ($25 / account / month): ${formatUsdCompact(econ.legacyAnnual)} per year`,
      `* Your bank's running cost on Cush Core ($1 / account / month): ${formatUsdCompact(econ.cushAnnual)} per year`,
      `* Illustrative annual delta: ${formatUsdCompact(econ.annualDelta)} per year`,
      `* Illustrative Cost of Delay (${econ.delayMonths} months): ${formatUsdCompact(econ.costOfDelay)}`,
      "",
      "## Cryptographic and Governance Posture",
      "* Ledger model: Append only double entry object ledger at NUMERIC(24,8) precision.",
      "* Cryptographic integrity: Quantum resistant BLAKE3 hash chains with zero RSA anywhere in the stack.",
      "* AI boundary: Advisory AI with verifiable traces and zero ledger write access; deterministic policy gates approve every posting.",
      "* Deployment model: Licensable software designed to run under each institution’s own regulatory and sovereign perimeter.",
      "",
      "Source: https://cush-core.com/briefing",
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cush-core-boardroom-brief-${lens}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <div id="boardroom-brief" className="boardroom-brief-card border border-line bg-paper text-ink">
      {/* Controls bar (hidden on print) */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-line bg-paper-2/80 px-5 py-4 sm:px-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
            Instant tailored summary · Print ready
          </p>
          <h2 className="mt-1 font-display text-2xl font-normal text-ink">
            Boardroom Brief generator
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-11 items-center gap-2 border border-night bg-night px-4 font-mono text-xs text-night-fg hover:bg-night-2 sm:min-h-10"
          >
            <Printer className="size-3.5" aria-hidden="true" />
            Print / Save PDF
          </button>
          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="inline-flex min-h-11 items-center gap-2 border border-line bg-paper px-3.5 font-mono text-xs text-ink hover:border-ink sm:min-h-10"
          >
            <Download className="size-3.5" aria-hidden="true" />
            Download Markdown
          </button>
        </div>
      </div>

      {/* Customisation controls (hidden on print) */}
      <div className="no-print grid gap-4 border-b border-line bg-paper-2/35 px-5 py-5 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Executive lens
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Select executive lens for boardroom brief">
            {EXECUTIVE_LENS_LIST.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectLens(item.id)}
                className={cn(
                  "min-h-11 border px-3 font-mono text-xs transition-colors sm:min-h-9",
                  lens === item.id
                    ? "border-night bg-night text-night-fg"
                    : "border-line bg-paper text-muted hover:text-ink",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-4">
          <label
            htmlFor="brief-org-name"
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
          >
            Institution or committee title (optional)
          </label>
          <input
            id="brief-org-name"
            type="text"
            value={institutionName}
            onChange={(e) => setInstitutionName(e.target.value)}
            placeholder="e.g. Global Retail Technology Committee"
            className="mt-2 h-9 w-full border border-line bg-paper px-3 text-sm text-ink focus:border-ink focus:outline-none"
          />
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="brief-accounts-select"
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
          >
            Modelled account scale
          </label>
          <select
            id="brief-accounts-select"
            value={accounts}
            onChange={(e) => setAccounts(Number(e.target.value))}
            className="mt-2 h-9 w-full border border-line bg-paper px-3 text-sm text-ink focus:border-ink focus:outline-none"
          >
            <option value={250000}>250k accounts</option>
            <option value={1000000}>1M accounts</option>
            <option value={2500000}>2.5M accounts</option>
            <option value={5000000}>5M accounts</option>
            <option value={10000000}>10M accounts</option>
          </select>
        </div>
      </div>

      {/* Printable Brief Body */}
      <div className="p-6 sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
              Cush Core · Executive Boardroom Brief
            </p>
            <h3 className="mt-2 font-display text-3xl font-normal text-ink">
              {institutionName.trim() || `Briefing Memorandum: ${config.label}`}
            </h3>
            <p className="mt-1 text-sm text-muted">
              Audience: {config.audience}
            </p>
          </div>
          <div className="border border-line bg-paper-2/60 px-3.5 py-2 font-mono text-[11px] text-ink">
            <p className="inline-flex items-center gap-1.5 text-signal">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              Licensable · Production 2027
            </p>
            <p className="mt-0.5 text-muted">Illustrative model · cush-core.com</p>
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-signal">
              01 Executive thesis
            </h4>
            <p className="mt-2 text-base leading-relaxed text-ink">{config.boardroomThesis}</p>

            <h4 className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-signal">
              02 Core architectural guarantees
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-soft">
              {config.boardroomBullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <span className="mt-2 size-1.5 shrink-0 bg-signal" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-line bg-paper-2/50 p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-signal">
                03 Illustrative economics ({formatAccountsCompact(econ.accounts)} accounts)
              </p>
              <dl className="mt-4 divide-y divide-line text-sm">
                <div className="flex items-baseline justify-between py-2.5">
                  <dt className="text-muted">Your bank's running cost today</dt>
                  <dd className="font-mono font-medium text-ink">
                    {formatUsdCompact(econ.legacyAnnual)} / yr
                  </dd>
                </div>
                <div className="flex items-baseline justify-between py-2.5">
                  <dt className="text-muted">Your bank's running cost on Cush Core</dt>
                  <dd className="font-mono font-medium text-ink">
                    {formatUsdCompact(econ.cushAnnual)} / yr
                  </dd>
                </div>
                <div className="flex items-baseline justify-between py-2.5">
                  <dt className="text-muted">Illustrative annual delta</dt>
                  <dd className="font-mono font-semibold text-signal">
                    {formatUsdCompact(econ.annualDelta)} / yr
                  </dd>
                </div>
                <div className="flex items-baseline justify-between py-2.5">
                  <dt className="text-muted">Illustrative Cost of Delay ({econ.delayMonths} mo)</dt>
                  <dd className="font-mono font-semibold text-ink">
                    {formatUsdCompact(econ.costOfDelay)}
                  </dd>
                </div>
              </dl>
              <p className="mt-3 text-[11px] leading-relaxed text-muted">
                Illustrative model only based on published legacy retail core benchmarks ($25 per
                account per month) against a $1 target architecture model. Zero live client claims.
              </p>
            </div>

            <div className="mt-4 border border-line bg-night p-5 text-night-fg">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-night-signal">
                04 Cryptographic and regulatory posture
              </p>
              <p className="mt-2 text-xs leading-relaxed text-night-muted">
                Append only double entry ledger sealed with quantum resistant BLAKE3 hash chains and
                zero RSA anywhere in the stack. Advisory AI holds zero ledger write access. Software
                is licensable and designed to run inside each institution’s own regulatory
                perimeter.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
