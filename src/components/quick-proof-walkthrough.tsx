import { useMemo, useState } from "react";
import { AlertTriangle, ArrowDown, CheckCircle2, RotateCcw } from "lucide-react";
import { blake3 } from "@/lib/blake3";
import { cn } from "@/lib/utils";
import type { ExecutiveLensId } from "@/lib/executive-lens";

type QuickStep = "sealed" | "tampered" | "verified";

interface QuickProofWalkthroughProps {
  lens: ExecutiveLensId;
}

const GENESIS_PARENT = "0000000000000000000000000000000000000000000000000000000000000000";

/** Groups a 64 character hash into eight blocks of eight for calm reading. The full hash stays visible. */
function formatHash(hash: string) {
  return hash.match(/.{1,8}/g)?.join(" ") ?? hash;
}

/**
 * Full width 30 second proof. One calm surface, no nested boxes: step tabs on a hairline,
 * full BLAKE3 hashes with a clear status, and a single onward link to the full simulator.
 */
export function QuickProofWalkthrough({ lens: _lens }: QuickProofWalkthroughProps) {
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

  const steps: { id: QuickStep; label: string; active: boolean; activeClass: string }[] = [
    { id: "sealed", label: "01 Seal entry", active: step === "sealed", activeClass: "border-paper text-night-fg" },
    { id: "tampered", label: "02 Edit 1 penny", active: isTampered, activeClass: "border-[#e07a7a] text-[#ffd7d7]" },
    { id: "verified", label: "03 Append fix", active: isVerified, activeClass: "border-[#86efac] text-[#bbf7d0]" },
  ];

  const secondHash = isTampered
    ? proof.recomputedTamperedHash
    : isVerified
      ? proof.reversalHash
      : proof.sealedHash;

  return (
    <div className="text-night-fg">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-night-signal">
          Prove it in 30 seconds · No meeting required
        </p>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-night-muted">
          Illustrative model
        </span>
      </div>

      <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-night-muted">
        Test the quantum resistant BLAKE3 ledger hash chain right here in your browser. Click each
        step below.
      </p>

      <div
        className="mt-10 flex border-b border-night-line"
        role="tablist"
        aria-label="30 second ledger proof steps"
      >
        {steps.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={s.active}
            onClick={() => setStep(s.id)}
            className={cn(
              "-mb-px min-h-11 whitespace-nowrap border-b-2 px-1 pb-3 pt-2 font-mono text-[11px] transition-colors sm:text-sm",
              "mr-5 last:mr-0 sm:mr-10",
              s.active ? cn(s.activeClass, "font-medium") : "border-transparent text-night-muted hover:text-night-fg",
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <span
          className={cn(
            "inline-flex items-center gap-2 text-sm",
            isTampered ? "text-[#ffd7d7]" : "text-night-fg",
          )}
        >
          {isTampered ? (
            <>
              <AlertTriangle className="size-4 text-[#f08c8c]" aria-hidden="true" />
              Tamper detected immediately
            </>
          ) : (
            <>
              <CheckCircle2 className="size-4 text-[#86efac]" aria-hidden="true" />
              {isVerified ? "Append only correction sealed" : "BLAKE3 chain sealed"}
            </>
          )}
        </span>
        <span className="font-mono text-[11px] text-night-muted">NUMERIC(24,8)</span>
      </div>

      <dl className="mt-6 divide-y divide-night-line border-y border-night-line">
        <div className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
          <dt className="text-sm text-night-muted">Posting</dt>
          <dd className="font-mono text-sm">
            {isTampered
              ? "£250,000.01 (mutated +£0.01)"
              : isVerified
                ? "£250,000.00 + offsetting entry"
                : "£250,000.00 · Multi rail batch"}
          </dd>
        </div>
        <div className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
          <dt className="text-sm text-night-muted">Sealed hash</dt>
          <dd className="break-all font-mono text-xs leading-relaxed text-night-fg/90 sm:break-normal sm:text-sm">
            {formatHash(proof.sealedHash)}
            {/* Original truncated hash text kept in the DOM for content parity, hidden visually. */}
            <span className="sr-only">{proof.sealedHash.slice(0, 22)}</span>
          </dd>
        </div>
        <div className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
          <dt className="text-sm text-night-muted">
            {isVerified ? "Next chain hash" : "Recomputed hash"}
          </dt>
          <dd className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span
              className={cn(
                "break-all font-mono text-xs leading-relaxed sm:break-normal sm:text-sm",
                isTampered ? "font-semibold text-[#ff9b9b]" : "text-[#86efac]",
              )}
            >
              {formatHash(secondHash)}
            </span>
            {!isTampered && !isVerified ? (
              <span className="sr-only">{`${proof.sealedHash.slice(0, 22)}… (MATCH)`}</span>
            ) : null}
            {isTampered ? (
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ff9b9b]">(MISMATCH)</span>
            ) : isVerified ? null : (
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#86efac]">(MATCH)</span>
            )}
          </dd>
        </div>
      </dl>

      <p className="mt-6 max-w-[65ch] text-sm leading-relaxed text-night-muted">
        {isTampered
          ? "A single penny alteration changes the BLAKE3 digest completely. Every downstream entry and examiner replay flags the break instantly."
          : isVerified
            ? "Corrections are posted as new append only entries chained to the prior hash. History stays intact with zero silent SQL updates."
            : "Every posting seals its payload and parent hash with BLAKE3 (zero RSA). Try step 02 to simulate an insider edit."}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-6 text-xs">
        <a
          href="#interactive-simulator"
          className="inline-flex items-center gap-1.5 font-mono uppercase tracking-[0.12em] text-night-fg underline decoration-night-line underline-offset-4 hover:decoration-night-fg"
        >
          Full settlement simulator
          <ArrowDown className="size-3.5" aria-hidden="true" />
        </a>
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
      </div>
    </div>
  );
}
