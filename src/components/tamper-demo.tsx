import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, Plus, RotateCcw, ShieldAlert, ShieldCheck } from "lucide-react";
import { blake3 } from "@/lib/blake3";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface LedgerEntry {
  seq: number;
  ref: string;
  narrative: string;
  amount: number;
  currency: "GBP";
  kind: "posting" | "reversal";
  sealedHash: string;
  prevSealedHash: string;
}

const INITIAL_SEEDS = [
  { ref: "TX-1001", narrative: "Customer opening deposit · Faster Payments", amount: 50.0, kind: "posting" as const },
  { ref: "TX-1002", narrative: "Inbound payroll credit · BACS", amount: 1200.0, kind: "posting" as const },
  { ref: "TX-1003", narrative: "Supplier settlement · Faster Payments", amount: -420.0, kind: "posting" as const },
  { ref: "TX-1004", narrative: "Card settlement · Scheme clearing", amount: -18.5, kind: "posting" as const },
];

const EXTRA_POSTINGS = [
  { ref: "TX-1005", narrative: "Treasury sweep · CHAPS", amount: 250.0, kind: "posting" as const },
  { ref: "TX-1006", narrative: "Correspondent FX settlement · SWIFT", amount: -145.0, kind: "posting" as const },
  { ref: "TX-1007", narrative: "Merchant payout · Instant rail", amount: 88.25, kind: "posting" as const },
];

const CONTROL_PLANE_STEPS = [
  {
    step: "01",
    name: "Intent intake",
    badge: "Inbound rail",
    headline: "£50.00 deposit instruction enters the control plane",
    detail:
      "The instruction arrives from an inbound payment scheme or channel API with a deterministic idempotency key and account reference.",
    artifact: {
      channel: "Faster Payments",
      account: "GB29 CUSH 0041 9082 1104",
      amount: "50.00000000 GBP",
      precision: "NUMERIC(24,8)",
    },
  },
  {
    step: "02",
    name: "Advisory AI proposal",
    badge: "Advisory only · Zero ledger write access",
    headline: "AI reads the intent. It never writes to the ledger.",
    detail:
      "Governed agents score counterparty risk, check velocity, and recommend routing. The model proposes metadata and a risk trace; it holds zero write credentials to the book.",
    artifact: {
      agent: "Risk & Routing Advisory",
      riskScore: "0.03 (within mandate)",
      ledgerWriteAccess: "NONE (hard architectural boundary)",
      trace: "Attached to instruction envelope",
    },
  },
  {
    step: "03",
    name: "Policy & sanctions gate",
    badge: "Deterministic rules",
    headline: "Institution mandate checked before money moves",
    detail:
      "Deterministic policy rules verify licence scope, sanctions screening, dual control thresholds, and account limits under the bank’s own ruleset.",
    artifact: {
      sanctions: "CLEAR",
      mandate: "Retail Current Account · Permitted",
      dualControl: "Below threshold",
      decision: "APPROVED FOR POSTING",
    },
  },
  {
    step: "04",
    name: "Balanced double entry envelope",
    badge: "NUMERIC(24,8)",
    headline: "Debits and credits must sum to zero",
    detail:
      "The ledger kernel constructs an atomic double entry envelope. No floating point arithmetic and no partial postings.",
    artifact: {
      debit: "FPS Settlement Pool · 50.00000000 GBP",
      credit: "Customer Current Account · 50.00000000 GBP",
      netDelta: "0.00000000 GBP",
      mode: "Append only",
    },
  },
  {
    step: "05",
    name: "BLAKE3 chain seal",
    badge: "Quantum resistant",
    headline: "Cryptographically linked to every prior entry",
    detail:
      "The posting is sealed with a BLAKE3 hash chaining its payload and the parent hash. No RSA anywhere in the stack. Any later edit breaks the chain immediately.",
    artifact: {
      algorithm: "BLAKE3 (256 bit)",
      rsaDependency: "Zero RSA anywhere in the stack",
      examinerView: "Instant replay and proof",
      status: "SEALED",
    },
  },
] as const;

function computeEntryHash(
  prevHash: string,
  seq: number,
  ref: string,
  amount: number,
  narrative: string,
  kind: string,
) {
  return blake3(`${prevHash}|${seq}|${ref}|${amount.toFixed(8)}|GBP|${kind}|${narrative}`);
}

function buildInitialChain(): LedgerEntry[] {
  const entries: LedgerEntry[] = [];
  let prev = "0".repeat(64);
  INITIAL_SEEDS.forEach((seed, idx) => {
    const seq = idx + 1;
    const sealedHash = computeEntryHash(prev, seq, seed.ref, seed.amount, seed.narrative, seed.kind);
    entries.push({
      seq,
      ref: seed.ref,
      narrative: seed.narrative,
      amount: seed.amount,
      currency: "GBP",
      kind: seed.kind,
      sealedHash,
      prevSealedHash: prev,
    });
    prev = sealedHash;
  });
  return entries;
}

function formatGbp(amount: number) {
  const sign = amount < 0 ? "-" : "+";
  return `${sign}£${Math.abs(amount).toFixed(2)}`;
}

export function TamperDemo({ compact = false }: { compact?: boolean }) {
  const [tab, setTab] = useState<"tamper" | "control">("tamper");
  const [entries, setEntries] = useState<LedgerEntry[]>(() => buildInitialChain());
  const [tampered, setTampered] = useState(false);
  const [reversed, setReversed] = useState(false);
  const [extraIdx, setExtraIdx] = useState(0);
  const [cpStep, setCpStep] = useState(0);

  const verifiedRows = useMemo(() => {
    let runningPrev = "0".repeat(64);
    let balance = 0;
    return entries.map((entry) => {
      const recomputed = computeEntryHash(
        runningPrev,
        entry.seq,
        entry.ref,
        entry.amount,
        entry.narrative,
        entry.kind,
      );
      const prevMatches = entry.prevSealedHash === runningPrev;
      const hashMatches = recomputed === entry.sealedHash;
      const valid = prevMatches && hashMatches;
      balance += entry.amount;
      runningPrev = recomputed;
      return {
        entry,
        recomputed,
        valid,
        balance,
      };
    });
  }, [entries]);

  const chainIntact = verifiedRows.every((r) => r.valid);
  const totalBalance = verifiedRows.length > 0 ? verifiedRows[verifiedRows.length - 1].balance : 0;

  function handleSimulateTamper() {
    setTampered(true);
    setReversed(false);
    setEntries((prev) =>
      prev.map((e, idx) =>
        idx === 0 ? { ...e, amount: 25.0, narrative: "Customer opening deposit · ALTERED IN PLACE" } : e,
      ),
    );
  }

  function handleApplyReversal() {
    const cleanBase = buildInitialChain();
    // Preserve any extra postings that were added before tamper
    const extras = entries.filter((e) => e.seq > INITIAL_SEEDS.length && e.kind === "posting");
    const rebuilt: LedgerEntry[] = [...cleanBase];
    let prev = rebuilt[rebuilt.length - 1].sealedHash;
    for (const ex of extras) {
      const seq = rebuilt.length + 1;
      const hash = computeEntryHash(prev, seq, ex.ref, ex.amount, ex.narrative, ex.kind);
      rebuilt.push({ ...ex, seq, sealedHash: hash, prevSealedHash: prev });
      prev = hash;
    }
    const seq = rebuilt.length + 1;
    const revRef = `REV-${1000 + seq}`;
    const revNarrative = "Append only adjustment reversal for TX-1001 (£50.00 -> £25.00 net)";
    const revHash = computeEntryHash(prev, seq, revRef, -25.0, revNarrative, "reversal");
    rebuilt.push({
      seq,
      ref: revRef,
      narrative: revNarrative,
      amount: -25.0,
      currency: "GBP",
      kind: "reversal",
      sealedHash: revHash,
      prevSealedHash: prev,
    });
    setEntries(rebuilt);
    setTampered(false);
    setReversed(true);
  }

  function handleAddPosting() {
    if (tampered) return;
    const nextSeed = EXTRA_POSTINGS[extraIdx % EXTRA_POSTINGS.length];
    setExtraIdx((i) => i + 1);
    setEntries((prev) => {
      const last = prev[prev.length - 1];
      const seq = last.seq + 1;
      const ref = `TX-${1000 + seq}`;
      const hash = computeEntryHash(last.sealedHash, seq, ref, nextSeed.amount, nextSeed.narrative, "posting");
      return [
        ...prev,
        {
          seq,
          ref,
          narrative: nextSeed.narrative,
          amount: nextSeed.amount,
          currency: "GBP",
          kind: "posting",
          sealedHash: hash,
          prevSealedHash: last.sealedHash,
        },
      ];
    });
  }

  function handleReset() {
    setEntries(buildInitialChain());
    setTampered(false);
    setReversed(false);
    setExtraIdx(0);
  }

  const activeControl = CONTROL_PLANE_STEPS[cpStep];
  const controlSeal = useMemo(
    () => blake3(`CONTROL_PLANE|${activeControl.step}|${activeControl.name}|${JSON.stringify(activeControl.artifact)}`),
    [activeControl],
  );

  return (
    <div className="border border-night-line bg-night-2 text-night-fg">
      {!compact ? (
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-night-line bg-night px-5 py-4 sm:px-8">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Sandbox demos">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "tamper"}
              onClick={() => setTab("tamper")}
              className={cn(
                "min-h-10 px-4 font-mono text-xs uppercase tracking-[0.14em] transition-colors",
                tab === "tamper"
                  ? "bg-paper text-night font-medium"
                  : "border border-night-line text-night-muted hover:text-night-fg",
              )}
            >
              01 · Tamper vs Immutable Ledger
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "control"}
              onClick={() => setTab("control")}
              className={cn(
                "min-h-10 px-4 font-mono text-xs uppercase tracking-[0.14em] transition-colors",
                tab === "control"
                  ? "bg-paper text-night font-medium"
                  : "border border-night-line text-night-muted hover:text-night-fg",
              )}
            >
              02 · Five Step Control Plane
            </button>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-night-muted">
            Client side BLAKE3 · Illustrative data
          </p>
        </div>
      ) : null}

      {tab === "tamper" || compact ? (
        <div className="p-5 sm:p-8">
          {/* Status banner */}
          <div
            className={cn(
              "flex flex-col gap-4 border p-4 sm:flex-row sm:items-center sm:justify-between",
              chainIntact
                ? "border-emerald-500/40 bg-emerald-950/35"
                : "border-red-400/60 bg-red-950/45",
            )}
            role="status"
            aria-live="polite"
          >
            <div className="flex items-start gap-3">
              {chainIntact ? (
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-emerald-400" aria-hidden="true" />
              ) : (
                <ShieldAlert className="mt-0.5 size-5 shrink-0 text-red-400" aria-hidden="true" />
              )}
              <div>
                <p
                  className={cn(
                    "font-mono text-xs font-medium uppercase tracking-[0.14em]",
                    chainIntact ? "text-emerald-300" : "text-red-300",
                  )}
                >
                  {chainIntact
                    ? reversed
                      ? "VERIFIED · FULL AUDIT TRAIL PRESERVED"
                      : "CHAIN INTEGRITY VERIFIED · ALL BLAKE3 HASHES MATCH"
                    : "CHAIN INTEGRITY FAILED · TAMPER DETECTED"}
                </p>
                <p className="mt-1 text-sm text-night-muted">
                  {chainIntact
                    ? reversed
                      ? "Original £50.00 entry remains intact. Correction recorded as an append only reversal entry with an unbroken BLAKE3 chain."
                      : "Every entry links cryptographically to its parent hash using quantum resistant BLAKE3. Zero RSA anywhere in the stack."
                    : "Entry #1 was altered in place from £50.00 to £25.00. Its recomputed BLAKE3 hash broke immediately and rippled across every downstream block."}
                </p>
              </div>
            </div>
            <div className="shrink-0 text-left sm:text-right">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-night-muted">
                Book balance
              </p>
              <p className="font-mono text-xl font-medium text-night-fg">
                £{totalBalance.toFixed(2)}
              </p>
            </div>
          </div>

          {/* Action controls */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant={tampered ? "nightOutline" : "invert"}
              onClick={handleSimulateTamper}
              disabled={tampered}
            >
              <AlertTriangle className="size-4" aria-hidden="true" />
              Simulate insider tamper (£50 to £25)
            </Button>

            <Button
              type="button"
              variant={tampered ? "invert" : "nightOutline"}
              onClick={handleApplyReversal}
            >
              <CheckCircle2 className="size-4" aria-hidden="true" />
              Apply Cush Core reversal
            </Button>

            {!compact ? (
              <Button
                type="button"
                variant="night"
                onClick={handleAddPosting}
                disabled={tampered}
              >
                <Plus className="size-4" aria-hidden="true" />
                Post sample entry
              </Button>
            ) : null}

            <Button type="button" variant="nightOutline" size="sm" onClick={handleReset}>
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Reset
            </Button>

            {compact ? (
              <Link
                to="/sandbox"
                className="ml-auto font-mono text-xs uppercase tracking-[0.14em] text-night-fg underline decoration-night-signal underline-offset-4 hover:text-night-muted"
              >
                Open full sandbox & control plane
              </Link>
            ) : null}
          </div>

          {/* Ledger chain rows */}
          <div className="mt-6 divide-y divide-night-line border border-night-line bg-night">
            {verifiedRows.map(({ entry, recomputed, valid }) => (
              <div
                key={`${entry.seq}-${entry.ref}`}
                className={cn(
                  "grid gap-3 px-4 py-4 sm:px-5 lg:grid-cols-12 lg:items-center",
                  !valid && "bg-red-950/25",
                  entry.kind === "reversal" && "bg-emerald-950/20",
                )}
              >
                <div className="flex items-center gap-3 lg:col-span-2">
                  <span
                    className={cn(
                      "inline-flex size-6 items-center justify-center font-mono text-xs",
                      valid
                        ? "border border-emerald-500/40 bg-emerald-950/50 text-emerald-300"
                        : "border border-red-400/60 bg-red-950/60 text-red-300",
                    )}
                  >
                    #{entry.seq}
                  </span>
                  <span className="font-mono text-xs text-night-muted">{entry.ref}</span>
                </div>

                <div className="lg:col-span-4">
                  <p className="text-sm font-medium text-night-fg">{entry.narrative}</p>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-night-muted">
                    {entry.kind === "reversal"
                      ? "Append only reversal"
                      : valid
                        ? "Verified block"
                        : "Hash mismatch detected"}
                  </p>
                </div>

                <div className="font-mono text-sm font-medium lg:col-span-2 lg:text-right">
                  <span className={entry.amount < 0 ? "text-night-signal" : "text-emerald-300"}>
                    {formatGbp(entry.amount)}
                  </span>
                </div>

                <div className="lg:col-span-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-night-muted">
                    {valid ? "BLAKE3 seal" : "Recorded vs recomputed BLAKE3"}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-xs text-night-fg/90" title={entry.sealedHash}>
                    {entry.sealedHash.slice(0, 28)}...
                  </p>
                  {!valid ? (
                    <p
                      className="mt-0.5 truncate font-mono text-xs text-red-300"
                      title={recomputed}
                    >
                      != {recomputed.slice(0, 28)}...
                    </p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-5 sm:p-8">
          <div className="mb-6 border-b border-night-line pb-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-night-signal">
              AI reads the intent. The ledger keeps the promise.
            </p>
            <p className="mt-2 max-w-[65ch] text-sm text-night-muted">
              Step through how Cush Core separates advisory intelligence from deterministic
              double entry accounting. Advisory agents never hold write access to the ledger.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <ol className="divide-y divide-night-line border border-night-line bg-night lg:col-span-5">
              {CONTROL_PLANE_STEPS.map((item, idx) => {
                const selected = idx === cpStep;
                return (
                  <li key={item.step}>
                    <button
                      type="button"
                      onClick={() => setCpStep(idx)}
                      className={cn(
                        "flex w-full items-start gap-4 px-4 py-4 text-left transition-colors",
                        selected
                          ? "bg-night-3 text-night-fg"
                          : "text-night-muted hover:bg-night-2 hover:text-night-fg",
                      )}
                    >
                      <span className="font-mono text-xs text-night-signal">{item.step}</span>
                      <div>
                        <p className="font-display text-lg leading-snug text-night-fg">{item.name}</p>
                        <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-night-muted">
                          {item.badge}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="border border-night-line bg-night p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-night-signal">
                  Step {activeControl.step} · {activeControl.badge}
                </span>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="nightOutline"
                    disabled={cpStep === 0}
                    onClick={() => setCpStep((s) => Math.max(0, s - 1))}
                  >
                    Previous
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="invert"
                    onClick={() => setCpStep((s) => (s + 1) % CONTROL_PLANE_STEPS.length)}
                  >
                    {cpStep === CONTROL_PLANE_STEPS.length - 1 ? "Restart" : "Next step"}
                  </Button>
                </div>
              </div>

              <h3 className="mt-4 font-display text-2xl text-night-fg">
                {activeControl.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-night-muted">
                {activeControl.detail}
              </p>

              <dl className="mt-6 grid gap-3 border-t border-night-line pt-5 sm:grid-cols-2">
                {Object.entries(activeControl.artifact).map(([k, v]) => (
                  <div key={k} className="border border-night-line bg-night-2 px-3.5 py-2.5">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-night-muted">
                      {k}
                    </dt>
                    <dd className="mt-1 font-mono text-xs text-night-fg">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 border-t border-night-line pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-night-muted">
                  Step trace BLAKE3 digest
                </p>
                <p className="mt-1 break-all font-mono text-xs text-night-fg/85">{controlSeal}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
