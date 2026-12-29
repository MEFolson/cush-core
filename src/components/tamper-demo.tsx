import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Download,
  FileJson,
  Globe2,
  Plus,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { blake3 } from "@/lib/blake3";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export interface FinancialCentre {
  id: string;
  label: string;
  shortName: string;
  currency: string;
  symbol: string;
  rails: string;
}

const FINANCIAL_CENTRES: readonly FinancialCentre[] = [
  {
    id: "lon",
    label: "London (GBP, FPS / CHAPS)",
    shortName: "London (GBP)",
    currency: "GBP",
    symbol: "£",
    rails: "Faster Payments and CHAPS",
  },
  {
    id: "sgp",
    label: "Singapore (SGD, FAST / MEPS+)",
    shortName: "Singapore (SGD)",
    currency: "SGD",
    symbol: "S$",
    rails: "FAST and MEPS+",
  },
  {
    id: "nyc",
    label: "New York (USD, FedNow / Fedwire)",
    shortName: "New York (USD)",
    currency: "USD",
    symbol: "$",
    rails: "FedNow and Fedwire",
  },
  {
    id: "fra",
    label: "Frankfurt (EUR, SEPA Instant / TARGET2)",
    shortName: "Frankfurt (EUR)",
    currency: "EUR",
    symbol: "€",
    rails: "SEPA Instant and TARGET2",
  },
  {
    id: "tyo",
    label: "Tokyo (JPY, Zengin / BOJ NET)",
    shortName: "Tokyo (JPY)",
    currency: "JPY",
    symbol: "¥",
    rails: "Zengin and BOJ NET",
  },
  {
    id: "zur",
    label: "Zurich (CHF, SIC)",
    shortName: "Zurich (CHF)",
    currency: "CHF",
    symbol: "CHF ",
    rails: "SIC Instant",
  },
  {
    id: "dxb",
    label: "Dubai (AED, IPP / UAEFTS)",
    shortName: "Dubai (AED)",
    currency: "AED",
    symbol: "AED ",
    rails: "IPP and UAEFTS",
  },
];

interface LedgerEntry {
  seq: number;
  ref: string;
  corridor: string;
  rail: string;
  narrative: string;
  amount: number;
  currency: string;
  kind: "posting" | "reversal";
  sealedHash: string;
  prevSealedHash: string;
}

interface CutoverEvent {
  detectedAt: string;
  corridor: string;
  rejectedRef: string;
  reason: string;
  chainImpact: string;
}

const GENESIS_HASH = "0000000000000000000000000000000000000000000000000000000000000000";

function hashPayload(
  prevHash: string,
  seq: number,
  ref: string,
  corridor: string,
  narrative: string,
  amount: number,
  currency: string,
  kind: string,
): string {
  const payload = `${prevHash}|${seq}|${ref}|${corridor}|${narrative}|${amount.toFixed(8)}|${currency}|${kind}`;
  return blake3(payload);
}

function buildCorridorEntries(origin: FinancialCentre, dest: FinancialCentre): LedgerEntry[] {
  const corridorCode = `${origin.shortName} to ${dest.shortName}`;
  const seeds = [
    {
      ref: "TX1001",
      rail: origin.rails,
      narrative: `Liquidity prefunding batch via ${origin.rails}`,
      amount: 250000.0,
      kind: "posting" as const,
    },
    {
      ref: "TX1002",
      rail: "ISO 20022 settlement",
      narrative: `Correspondent treasury leg from ${origin.shortName} to ${dest.shortName}`,
      amount: -118500.0,
      kind: "posting" as const,
    },
    {
      ref: "TX1003",
      rail: dest.rails,
      narrative: `Instant beneficiary credit cleared via ${dest.rails}`,
      amount: 84250.5,
      kind: "posting" as const,
    },
    {
      ref: "TX1004",
      rail: "Scheme clearing",
      narrative: "Card and merchant settlement sweep onto single book",
      amount: -14200.25,
      kind: "posting" as const,
    },
  ];

  const out: LedgerEntry[] = [];
  let prev = GENESIS_HASH;
  for (let i = 0; i < seeds.length; i++) {
    const s = seeds[i];
    const seq = i + 1;
    const h = hashPayload(prev, seq, s.ref, corridorCode, s.narrative, s.amount, origin.currency, s.kind);
    out.push({
      seq,
      ref: s.ref,
      corridor: corridorCode,
      rail: s.rail,
      narrative: s.narrative,
      amount: s.amount,
      currency: origin.currency,
      kind: s.kind,
      sealedHash: h,
      prevSealedHash: prev,
    });
    prev = h;
  }
  return out;
}

const CONTROL_PLANE_STEPS = [
  {
    step: "01",
    name: "Intent intake",
    badge: "Inbound rail",
    headline: "Multi rail settlement instruction enters the control plane",
    detail:
      "The instruction arrives from a domestic instant scheme, ISO 20022 gateway or channel API with a deterministic idempotency key and account reference.",
    artifact: {
      channel: "Multi rail gateway",
      idempotency: "Deterministic key verified",
      precision: "NUMERIC(24,8)",
      mode: "Single book intake",
    },
  },
  {
    step: "02",
    name: "Advisory AI proposal",
    badge: "Advisory only · Zero ledger write access",
    headline: "AI reads the intent. It never writes to the ledger.",
    detail:
      "Governed agents score counterparty risk, check corridor velocity and recommend routing. The model proposes metadata and an auditable trace; it holds zero write credentials to the book.",
    artifact: {
      agent: "Risk and Routing Advisory",
      riskScore: "0.03 (within mandate)",
      ledgerWriteAccess: "NONE (hard architectural boundary)",
      trace: "Attached to instruction envelope",
    },
  },
  {
    step: "03",
    name: "Policy and sanctions gate",
    badge: "Deterministic rules",
    headline: "Institution mandate checked before money moves",
    detail:
      "Deterministic policy rules verify licence scope, sanctions screening, dual control thresholds and account limits under the bank’s own ruleset.",
    artifact: {
      sanctions: "CLEAR",
      mandate: "Institutional corridor permitted",
      dualControl: "Verified within policy",
      decision: "APPROVED FOR POSTING",
    },
  },
  {
    step: "04",
    name: "Balanced double entry envelope",
    badge: "NUMERIC(24,8)",
    headline: "Debits and credits must sum to zero",
    detail:
      "The ledger kernel constructs an atomic double entry envelope across the corridor. No floating point arithmetic and no partial postings.",
    artifact: {
      debit: "Origin settlement pool",
      credit: "Destination clearing book",
      netDelta: "0.00000000",
      mode: "Append only",
    },
  },
  {
    step: "05",
    name: "BLAKE3 chain seal",
    badge: "Quantum resistant",
    headline: "Cryptographically linked to every prior entry",
    detail:
      "The posting is sealed with a BLAKE3 hash chaining its payload and parent hash. Zero RSA anywhere in the stack. Any later edit breaks the chain immediately.",
    artifact: {
      algorithm: "BLAKE3 (256 bit)",
      rsaDependency: "Zero RSA anywhere in the stack",
      examinerView: "Instant replay and JSON receipt",
      status: "SEALED",
    },
  },
] as const;

interface TamperDemoProps {
  compact?: boolean;
}

export function TamperDemo({ compact = false }: TamperDemoProps) {
  const [originId, setOriginId] = useState<string>("lon");
  const [destId, setDestId] = useState<string>("sgp");

  const origin = FINANCIAL_CENTRES.find((c) => c.id === originId) ?? FINANCIAL_CENTRES[0];
  const dest = FINANCIAL_CENTRES.find((c) => c.id === destId) ?? FINANCIAL_CENTRES[1];

  const [entries, setEntries] = useState<LedgerEntry[]>(() =>
    buildCorridorEntries(FINANCIAL_CENTRES[0], FINANCIAL_CENTRES[1]),
  );
  const [tamperedSeq, setTamperedSeq] = useState<number | null>(null);
  const [cutoverEvent, setCutoverEvent] = useState<CutoverEvent | null>(null);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [showReceiptJson, setShowReceiptJson] = useState<boolean>(false);
  const [batchCounter, setBatchCounter] = useState<number>(1);

  const verified = useMemo(() => {
    let runningPrev = GENESIS_HASH;
    let chainBroken = false;
    return entries.map((e) => {
      const recomputed = hashPayload(
        runningPrev,
        e.seq,
        e.ref,
        e.corridor,
        e.narrative,
        e.amount,
        e.currency,
        e.kind,
      );
      const exactMatch = recomputed === e.sealedHash && runningPrev === e.prevSealedHash;
      if (!exactMatch) chainBroken = true;
      const status = exactMatch && !chainBroken ? ("valid" as const) : ("broken" as const);
      runningPrev = recomputed;
      return {
        ...e,
        recomputedHash: recomputed,
        status,
        isTamperSource: tamperedSeq === e.seq,
      };
    });
  }, [entries, tamperedSeq]);

  const anyBroken = verified.some((v) => v.status === "broken");
  const balance = entries.reduce((sum, e) => sum + e.amount, 0);

  const receiptObject = useMemo(() => {
    const corePayload = {
      schema: "cush-core.verification-receipt.v1",
      disclaimer: "Illustrative settlement and cryptographic simulator output (not live production banking data).",
      corridor: {
        origin: origin.label,
        destination: dest.label,
        settlementCurrency: origin.currency,
      },
      cryptography: {
        hashAlgorithm: "BLAKE3 (256 bit)",
        rsaDependency: "none",
        ledgerMode: "append_only_double_entry",
        precision: "NUMERIC(24,8)",
      },
      verificationStatus: anyBroken ? "TAMPER_DETECTED" : "VERIFIED",
      cutoverGuardEvent: cutoverEvent,
      entryCount: verified.length,
      netBalance: Number(balance.toFixed(2)),
      chain: verified.map((v) => ({
        seq: v.seq,
        ref: v.ref,
        rail: v.rail,
        kind: v.kind,
        amount: Number(v.amount.toFixed(2)),
        currency: v.currency,
        prevSealedHash: v.prevSealedHash,
        sealedHash: v.sealedHash,
        recomputedHash: v.recomputedHash,
        valid: v.status === "valid",
      })),
    };
    const receiptHash = blake3(JSON.stringify(corePayload));
    return {
      ...corePayload,
      receiptHash,
    };
  }, [origin, dest, anyBroken, cutoverEvent, verified, balance]);

  function handleCorridorChange(newOriginId: string, newDestId: string) {
    const safeOrigin = FINANCIAL_CENTRES.find((c) => c.id === newOriginId) ?? FINANCIAL_CENTRES[0];
    let safeDest = FINANCIAL_CENTRES.find((c) => c.id === newDestId) ?? FINANCIAL_CENTRES[1];
    if (safeDest.id === safeOrigin.id) {
      safeDest = FINANCIAL_CENTRES.find((c) => c.id !== safeOrigin.id) ?? FINANCIAL_CENTRES[1];
    }
    setOriginId(safeOrigin.id);
    setDestId(safeDest.id);
    setEntries(buildCorridorEntries(safeOrigin, safeDest));
    setTamperedSeq(null);
    setCutoverEvent(null);
  }

  function handleRunBatch() {
    if (anyBroken) return;
    const last = entries[entries.length - 1];
    const nextSeq = last.seq + 1;
    const nextBatch = batchCounter + 1;
    const ref = `TX${1000 + nextSeq}`;
    const corridorCode = `${origin.shortName} to ${dest.shortName}`;
    const amount = nextSeq % 2 === 0 ? -42500.0 : 68400.75;
    const narrative = `Batch #${nextBatch} multi rail settlement across ${corridorCode}`;
    const h = hashPayload(
      last.sealedHash,
      nextSeq,
      ref,
      corridorCode,
      narrative,
      amount,
      origin.currency,
      "posting",
    );
    setBatchCounter(nextBatch);
    setCutoverEvent(null);
    setEntries([
      ...entries,
      {
        seq: nextSeq,
        ref,
        corridor: corridorCode,
        rail: nextSeq % 2 === 0 ? dest.rails : origin.rails,
        narrative,
        amount,
        currency: origin.currency,
        kind: "posting",
        sealedHash: h,
        prevSealedHash: last.sealedHash,
      },
    ]);
  }

  function handleInsiderTamper() {
    if (anyBroken) return;
    const targetIdx = entries.length >= 2 ? 1 : 0;
    const target = entries[targetIdx];
    setEntries(
      entries.map((e, i) =>
        i === targetIdx ? { ...e, amount: Number((e.amount + 0.01).toFixed(2)) } : e,
      ),
    );
    setTamperedSeq(target.seq);
    setCutoverEvent(null);
  }

  function handleCutoverFailure() {
    const corridorCode = `${origin.shortName} to ${dest.shortName}`;
    setCutoverEvent({
      detectedAt: new Date().toISOString(),
      corridor: corridorCode,
      rejectedRef: "TX1002",
      reason:
        "Legacy weekend batch cutover attempted out of sequence replay of TX1002 with mismatched parent hash.",
      chainImpact:
        "ZERO CORRUPTION: Deterministic idempotency key and BLAKE3 parent hash check rejected the malformed cutover before posting.",
    });
  }

  function handleAppendReversal() {
    if (anyBroken) return;
    const last = entries[entries.length - 1];
    const nextSeq = last.seq + 1;
    const ref = `TX${1000 + nextSeq}`;
    const corridorCode = `${origin.shortName} to ${dest.shortName}`;
    const reversalAmount = Number((-last.amount).toFixed(2));
    const narrative = `Append only offsetting reversal of ${last.ref} (original entry preserved)`;
    const h = hashPayload(
      last.sealedHash,
      nextSeq,
      ref,
      corridorCode,
      narrative,
      reversalAmount,
      origin.currency,
      "reversal",
    );
    setCutoverEvent(null);
    setEntries([
      ...entries,
      {
        seq: nextSeq,
        ref,
        corridor: corridorCode,
        rail: "Ledger kernel",
        narrative,
        amount: reversalAmount,
        currency: origin.currency,
        kind: "reversal",
        sealedHash: h,
        prevSealedHash: last.sealedHash,
      },
    ]);
  }

  function handleReset() {
    setEntries(buildCorridorEntries(origin, dest));
    setTamperedSeq(null);
    setCutoverEvent(null);
  }

  function handleDownloadReceipt() {
    const json = JSON.stringify({ ...receiptObject, exportedAtUtc: new Date().toISOString() }, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cush-core-blake3-receipt-${origin.id}-${dest.id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function formatMoney(amount: number, symbol: string) {
    const abs = Math.abs(amount).toLocaleString("en-GB", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return amount < 0 ? `(${symbol}${abs})` : `${symbol}${abs}`;
  }

  const currentStep = CONTROL_PLANE_STEPS[activeStep];

  return (
    <div id="interactive-simulator" className="space-y-8">
      {/* Unified Multi Rail Global Settlement + BLAKE3 Tamper Simulator */}
      <div className="border border-night-line bg-night text-night-fg">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-night-line bg-night-2 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            {anyBroken ? (
              <ShieldAlert className="size-5 shrink-0 text-[#f08c8c]" aria-hidden="true" />
            ) : (
              <ShieldCheck className="size-5 shrink-0 text-[#86efac]" aria-hidden="true" />
            )}
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-night-signal">
                Unified multi rail settlement and BLAKE3 tamper simulator
              </p>
              <p className="mt-0.5 text-sm text-night-fg">
                {anyBroken
                  ? `Tamper detected at entry #${tamperedSeq}: BLAKE3 hash chain invalidated immediately`
                  : `Chain verified · ${verified.length} entries sealed · Corridor ${origin.shortName} to ${dest.shortName}`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="border border-night-line bg-night px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-night-muted">
              Illustrative model · Real BLAKE3
            </span>
            <span
              className={cn(
                "border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em]",
                anyBroken
                  ? "border-[#b84a4a] bg-[#3a161b] text-[#ffd7d7]"
                  : "border-[#3f7a56] bg-[#102e20] text-[#bbf7d0]",
              )}
            >
              {anyBroken ? "TAMPER DETECTED" : "CHAIN VERIFIED"}
            </span>
          </div>
        </div>

        {/* Corridor Picker Bar */}
        <div className="border-b border-night-line bg-night/70 px-5 py-5 sm:px-8">
          <div className="grid gap-4 md:grid-cols-12 md:items-end">
            <div className="md:col-span-5">
              <label
                htmlFor="corridor-origin"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-night-muted"
              >
                <Globe2 className="size-3.5 text-night-signal" aria-hidden="true" />
                Origin financial centre
              </label>
              <select
                id="corridor-origin"
                value={origin.id}
                onChange={(e) => handleCorridorChange(e.target.value, dest.id)}
                className="mt-2 h-11 w-full border border-night-line bg-night-2 px-3 text-sm text-night-fg focus:border-paper focus:outline-none"
              >
                {FINANCIAL_CENTRES.map((centre) => (
                  <option key={centre.id} value={centre.id}>
                    {centre.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="hidden items-center justify-center pb-3 md:col-span-1 md:flex">
              <ArrowRight className="size-4 text-night-signal" aria-hidden="true" />
            </div>

            <div className="md:col-span-6">
              <label
                htmlFor="corridor-dest"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-night-muted"
              >
                <Globe2 className="size-3.5 text-night-signal" aria-hidden="true" />
                Destination financial centre
              </label>
              <select
                id="corridor-dest"
                value={dest.id}
                onChange={(e) => handleCorridorChange(origin.id, e.target.value)}
                className="mt-2 h-11 w-full border border-night-line bg-night-2 px-3 text-sm text-night-fg focus:border-paper focus:outline-none"
              >
                {FINANCIAL_CENTRES.filter((c) => c.id !== origin.id).map((centre) => (
                  <option key={centre.id} value={centre.id}>
                    {centre.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Action Controls */}
          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleRunBatch}
              disabled={anyBroken}
              className="inline-flex min-h-11 items-center gap-2 border border-paper bg-paper px-3.5 py-2 font-mono text-xs font-medium text-night transition-colors hover:bg-paper-2 disabled:cursor-not-allowed disabled:opacity-45 sm:min-h-10"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              Run settlement batch
            </button>

            <button
              type="button"
              onClick={handleInsiderTamper}
              disabled={anyBroken}
              className="inline-flex min-h-11 items-center gap-2 border border-[#b84a4a] bg-[#3a161b] px-3.5 py-2 font-mono text-xs text-[#ffd7d7] transition-colors hover:bg-[#4d1d24] disabled:cursor-not-allowed disabled:opacity-45 sm:min-h-10"
            >
              <AlertTriangle className="size-3.5" aria-hidden="true" />
              Simulate insider edit (+0.01)
            </button>

            <button
              type="button"
              onClick={handleCutoverFailure}
              className="inline-flex min-h-11 items-center gap-2 border border-night-line bg-night-2 px-3.5 py-2 font-mono text-xs text-night-fg transition-colors hover:border-night-signal sm:min-h-10"
            >
              <Zap className="size-3.5 text-night-signal" aria-hidden="true" />
              Simulate weekend cutover failure
            </button>

            <button
              type="button"
              onClick={handleAppendReversal}
              disabled={anyBroken}
              className="inline-flex min-h-11 items-center gap-2 border border-night-line bg-night-2 px-3.5 py-2 font-mono text-xs text-night-fg transition-colors hover:border-paper disabled:cursor-not-allowed disabled:opacity-45 sm:min-h-10"
            >
              Post offsetting reversal
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-11 items-center gap-2 border border-night-line bg-night px-3 py-2 font-mono text-xs text-night-muted transition-colors hover:text-night-fg sm:min-h-10"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>

          {/* Cutover failure guard banner */}
          {cutoverEvent && (
            <div
              role="status"
              className="mt-4 border border-[#3f7a56] bg-[#102e20]/80 p-4 text-xs leading-relaxed text-[#d9f9e6]"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#86efac]">
                Weekend cutover failure contained · {cutoverEvent.corridor}
              </p>
              <p className="mt-1.5">{cutoverEvent.reason}</p>
              <p className="mt-1 font-medium text-white">{cutoverEvent.chainImpact}</p>
            </div>
          )}
        </div>

        {/* Ledger Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-night-line bg-night-2/80 font-mono text-[10px] uppercase tracking-[0.14em] text-night-muted">
                <th className="px-4 py-3 sm:px-6">Seq / Ref</th>
                <th className="px-4 py-3">Rail and narrative</th>
                <th className="px-4 py-3 text-right">Amount ({origin.currency})</th>
                <th className="px-4 py-3">BLAKE3 sealed hash</th>
                <th className="px-4 py-3 text-right sm:px-6">Chain status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-night-line/70">
              {verified.map((row) => {
                const broken = row.status === "broken";
                return (
                  <tr
                    key={`${row.seq}-${row.ref}`}
                    className={cn(
                      "transition-colors",
                      broken ? "bg-[#2a1216]/90 text-[#ffd7d7]" : "hover:bg-night-2/50",
                    )}
                  >
                    <td className="whitespace-nowrap px-4 py-3.5 font-mono sm:px-6">
                      <span className="text-night-muted">#{row.seq}</span>{" "}
                      <span className="font-medium text-night-fg">{row.ref}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-night-fg">{row.narrative}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-night-muted">
                        {row.rail} · {row.kind === "reversal" ? "Append only reversal" : "Double entry posting"}
                      </p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right font-mono text-sm">
                      {formatMoney(row.amount, origin.symbol)}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[11px]">
                      <p className="text-night-fg/90">{row.sealedHash.slice(0, 20)}…</p>
                      {broken && (
                        <p className="mt-0.5 text-[#ff9b9b]">
                          Recomputed: {row.recomputedHash.slice(0, 20)}…
                        </p>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right font-mono sm:px-6">
                      {broken ? (
                        <span className="inline-flex items-center gap-1 text-[#ff9b9b]">
                          <AlertTriangle className="size-3.5" aria-hidden="true" />
                          {row.isTamperSource ? "MUTATED" : "CHAIN BROKEN"}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[#86efac]">
                          <CheckCircle2 className="size-3.5" aria-hidden="true" />
                          SEALED
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Receipt Export & Summary Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-night-line bg-night-2 px-5 py-4 sm:px-8">
          <div className="space-y-0.5 text-xs">
            <p className="font-mono text-night-fg">
              Corridor net position: <span className="font-semibold">{formatMoney(balance, origin.symbol)}</span>{" "}
              ({origin.currency})
            </p>
            <p className="font-mono text-[11px] text-night-muted">
              Receipt digest (BLAKE3): {receiptObject.receiptHash.slice(0, 28)}…
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowReceiptJson((v) => !v)}
              aria-expanded={showReceiptJson}
              className="inline-flex min-h-11 items-center gap-1.5 border border-night-line bg-night px-3 font-mono text-[11px] text-night-fg hover:border-paper sm:min-h-9"
            >
              <FileJson className="size-3.5" aria-hidden="true" />
              {showReceiptJson ? "Hide JSON receipt" : "Inspect JSON receipt"}
            </button>
            <button
              type="button"
              onClick={handleDownloadReceipt}
              className="inline-flex min-h-11 items-center gap-1.5 border border-paper bg-paper px-3.5 font-mono text-[11px] font-medium text-night hover:bg-paper-2 sm:min-h-9"
            >
              <Download className="size-3.5" aria-hidden="true" />
              Download JSON verification receipt
            </button>
          </div>
        </div>

        {showReceiptJson && (
          <div className="border-t border-night-line bg-[#07101f] px-5 py-4 sm:px-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-night-muted">
              Cryptographic verification receipt (JSON)
            </p>
            <pre className="mt-2 max-h-72 overflow-auto border border-night-line bg-night p-4 font-mono text-[11px] leading-relaxed text-night-fg/90">
              {JSON.stringify(receiptObject, null, 2)}
            </pre>
          </div>
        )}
      </div>

      {/* 5 Step Control Plane Walkthrough */}
      {!compact && (
        <div className="border border-line bg-paper text-ink">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper-2/70 px-5 py-4 sm:px-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
                Five step control plane walkthrough
              </p>
              <h2 className="mt-1 font-display text-2xl font-normal text-ink">
                How an instruction moves from intake to BLAKE3 seal
              </h2>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link to="/platform">Explore full architecture</Link>
            </Button>
          </div>

          <div className="grid lg:grid-cols-12">
            <div className="divide-y divide-line border-b border-line lg:col-span-5 lg:border-b-0 lg:border-r">
              {CONTROL_PLANE_STEPS.map((item, idx) => {
                const active = idx === activeStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={cn(
                      "flex w-full items-start gap-4 px-5 py-4 text-left transition-colors sm:px-6",
                      active ? "bg-night text-night-fg" : "bg-paper hover:bg-paper-2/60",
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-xs pt-0.5",
                        active ? "text-night-signal" : "text-signal",
                      )}
                    >
                      {item.step}
                    </span>
                    <div>
                      <p className="font-display text-lg">{item.name}</p>
                      <p
                        className={cn(
                          "mt-0.5 font-mono text-[11px]",
                          active ? "text-night-muted" : "text-muted",
                        )}
                      >
                        {item.badge}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-6 sm:p-8 lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal">
                Step {currentStep.step} · {currentStep.badge}
              </p>
              <h3 className="mt-2 font-display text-2xl text-ink">{currentStep.headline}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{currentStep.detail}</p>

              <dl className="mt-6 grid gap-3 border border-line bg-paper-2/50 p-4 sm:grid-cols-2">
                {Object.entries(currentStep.artifact).map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      {k}
                    </dt>
                    <dd className="mt-1 font-mono text-xs text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
