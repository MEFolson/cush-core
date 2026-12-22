import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowDown, CheckCircle2, RotateCcw, ShieldCheck } from "lucide-react";
import { blake3 } from "@/lib/blake3";
import { cn } from "@/lib/utils";
import type { ExecutiveLensId } from "@/lib/executive-lens";

type QuickStep = "sealed" | "tampered" | "verified";

interface QuickProofWalkthroughProps {
  lens: ExecutiveLensId;
}

const GENESIS_PARENT = "0000000000000000000000000000000000000000000000000000000000000000";

export function QuickProofWalkthrough({ lens }: QuickProofWalkthroughProps) {
  const [step, setStep] = useState<QuickStep>("sealed");

  const proof = useMemo(() => {
    const sealedPayload = "TX9001|CORRIDOR:LON_SGP|AMOUNT:250000.00000000|CCY:GBP|MODE:APPEND_ONLY";
    const tamperedPayload = "TX9001|CORRIDOR:LON_SGP|AMOUNT:250000.01000000|CCY:GBP|MODE:APPEND_ONLY";
    const sealedHash = blake3(`${GENESIS_PARENT}|${sealedPayload}`);
    const recomputedTamperedHash = blake3(`${GENESIS_PARENT}|${tamperedPayload}`);
    const reversalHash = blake3(
      `${sealedHash}|TX9002|REVERSAL_OF:TX9001|AMOUNT:0.01000000|MODE:APPEND_ONLY`,
    );
    return {
      sealedHash,
      recomputedTamperedHash,
      reversalHash,
    };
  }, []);

  const isTampered = step === "tampered";
  const isVerified = step === "verified";

  return (
    <div className="border border-night-line bg-night-2/95 p-5 text-night-fg sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-night-line pb-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-night-signal">
          Prove it in 30 seconds · No meeting required
        </p>
        <span className="border border-night-line bg-night px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-night-muted">
          Illustrative model
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-night-muted">
        Test the quantum resistant BLAKE3 ledger hash chain right here in your browser. Click each
        step below.
      </p>

      <div className="mt-4 grid grid-cols-3 gap-2" role="tablist" aria-label="30 second ledger proof steps">
        <button
          type="button"
          role="tab"
          aria-selected={step === "sealed"}
          onClick={() => setStep("sealed")}
          className={cn(
            "min-h-10 border px-2.5 py-2 text-left font-mono text-[11px] transition-colors",
            step === "sealed"
              ? "border-paper bg-paper text-night font-medium"
              : "border-night-line bg-night text-night-muted hover:text-night-fg",
          )}
        >
          01 Seal entry
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={isTampered}
          onClick={() => setStep("tampered")}
          className={cn(
            "min-h-10 border px-2.5 py-2 text-left font-mono text-[11px] transition-colors",
            isTampered
              ? "border-[#e07a7a] bg-[#3a161b] text-[#ffd7d7] font-medium"
              : "border-night-line bg-night text-night-muted hover:text-night-fg",
          )}
        >
          02 Edit 1 penny
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={isVerified}
          onClick={() => setStep("verified")}
          className={cn(
            "min-h-10 border px-2.5 py-2 text-left font-mono text-[11px] transition-colors",
            isVerified
              ? "border-[#86efac]/70 bg-[#102e20] text-[#bbf7d0] font-medium"
              : "border-night-line bg-night text-night-muted hover:text-night-fg",
          )}
        >
          03 Append fix
        </button>
      </div>

      <div
        className={cn(
          "mt-4 border p-4 font-mono text-xs transition-colors",
          isTampered
            ? "border-[#b84a4a] bg-[#2a1216] text-[#ffd7d7]"
            : "border-night-line bg-night text-night-fg",
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em]">
            {isTampered ? (
              <>
                <AlertTriangle className="size-3.5 text-[#f08c8c]" aria-hidden="true" />
                Tamper detected immediately
              </>
            ) : (
              <>
                <CheckCircle2 className="size-3.5 text-[#86efac]" aria-hidden="true" />
                {isVerified ? "Append only correction sealed" : "BLAKE3 chain sealed"}
              </>
            )}
          </span>
          <span className="text-[11px] text-night-muted">NUMERIC(24,8)</span>
        </div>

        <dl className="mt-3 space-y-2 text-[11px]">
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-night-muted">Posting</dt>
            <dd className="text-right">
              {isTampered
                ? "£250,000.01 (mutated +£0.01)"
                : isVerified
                  ? "£250,000.00 + offsetting entry"
                  : "£250,000.00 · Multi rail batch"}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-night-muted">Sealed hash</dt>
            <dd className="truncate text-right text-night-fg/90">{proof.sealedHash.slice(0, 22)}…</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-night-muted">
              {isVerified ? "Next chain hash" : "Recomputed hash"}
            </dt>
            <dd
              className={cn(
                "truncate text-right",
                isTampered ? "font-semibold text-[#ff9b9b]" : "text-[#86efac]",
              )}
            >
              {isTampered
                ? `${proof.recomputedTamperedHash.slice(0, 22)}… (MISMATCH)`
                : isVerified
                  ? `${proof.reversalHash.slice(0, 22)}…`
                  : `${proof.sealedHash.slice(0, 22)}… (MATCH)`}
            </dd>
          </div>
        </dl>

        <p className="mt-3 border-t border-night-line/80 pt-2.5 font-sans text-xs leading-relaxed text-night-muted">
          {isTampered
            ? "A single penny alteration changes the BLAKE3 digest completely. Every downstream entry and examiner replay flags the break instantly."
            : isVerified
              ? "Corrections are posted as new append only entries chained to the prior hash. History stays intact with zero silent SQL updates."
              : "Every posting seals its payload and parent hash with BLAKE3 (zero RSA). Try step 02 to simulate an insider edit."}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <a
          href="#interactive-simulator"
          className="inline-flex items-center gap-1.5 font-mono uppercase tracking-[0.12em] text-night-fg underline decoration-night-line underline-offset-4 hover:decoration-night-fg"
        >
          Full settlement simulator
          <ArrowDown className="size-3.5" aria-hidden="true" />
        </a>
        <div className="flex items-center gap-3">
          {step !== "sealed" && (
            <button
              type="button"
              onClick={() => setStep("sealed")}
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-night-muted hover:text-night-fg"
            >
              <RotateCcw className="size-3" aria-hidden="true" />
              Reset
            </button>
          )}
          <Link
            to="/briefing"
            search={{ lens }}
            className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-night-signal hover:text-night-fg"
          >
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Boardroom brief
          </Link>
        </div>
      </div>
    </div>
  );
}
