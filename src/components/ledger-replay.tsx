import { useMemo, useState } from "react";
import { blake3 } from "@/lib/blake3";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const STEPS = [
  {
    id: "instruct",
    label: "Instruction",
    title: "£12,400 received · Faster Payments",
    detail:
      "Originating institution: corporate in Manchester. Beneficiary: current account at the receiving bank. Purpose: supplier settlement.",
    payload: "FPS|GBP|12400.00000000|MANCHESTER_CORP|SUPPLIER_SETTLEMENT",
  },
  {
    id: "policy",
    label: "Policy",
    title: "Mandate evaluated",
    detail:
      "Current account inbound, permitted. Dual control threshold not met. Velocity within standing mandate.",
    payload: "POLICY_GATE|MANDATE_OK|DUAL_CONTROL_NA|VELOCITY_PASS",
  },
  {
    id: "risk",
    label: "Risk agent",
    title: "In flight score 0.04 · pass",
    detail:
      "Name enquiry matched. No sanctions hit. Advisory AI attaches an explainable trace for the officer who may later ask. Zero ledger write access.",
    payload: "RISK_ADVISORY|SCORE_0.04|SANCTIONS_CLEAR|COP_MATCH",
  },
  {
    id: "route",
    label: "Routing agent",
    title: "Posted internally · no external rail",
    detail:
      "Inbound Faster Payments. The credit is the book. Routing agent stands down; no second vendor required.",
    payload: "ROUTE_DECISION|INTERNAL_BOOK|EXTERNAL_RAIL_NONE",
  },
  {
    id: "post",
    label: "Ledger",
    title: "Posted · BLAKE3 chain extended",
    detail:
      "Debit Faster Payments settlement NUMERIC(24,8), credit current account. The book is the evidence, not a log beside the book.",
    payload: "DOUBLE_ENTRY|DR_FPS_SETTLE_12400|CR_ACCT_12400|QUANTUM_RESISTANT_BLAKE3",
  },
  {
    id: "out",
    label: "Credit",
    title: "Account credited · advice issued",
    detail:
      "Beneficiary name confirmed. The customer sees the institution’s brand, not ours.",
    payload: "CREDIT_CONFIRMED|ADVICE_ISSUED|WHITE_LABEL_BRAND",
  },
] as const;

export function LedgerReplay() {
  const [cursor, setCursor] = useState(0);

  const chain = useMemo(() => {
    const out: { hash: string; parent: string }[] = [];
    let prev = "0".repeat(64);
    for (const s of STEPS) {
      const hash = blake3(`${prev}|${s.id}|${s.payload}`);
      out.push({ hash, parent: prev });
      prev = hash;
    }
    return out;
  }, []);

  const step = STEPS[cursor];
  const current = chain[cursor];

  return (
    <div className="border border-line bg-paper text-ink">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-paper-2/60 px-5 py-4 sm:px-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
            Illustrative transaction data · Real client side BLAKE3
          </p>
          <p className="mt-1 font-display text-lg">
            One instruction, replayed across six stations
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={cursor === 0}
            onClick={() => setCursor((c) => Math.max(0, c - 1))}
          >
            Previous
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() => setCursor((c) => (c + 1) % STEPS.length)}
          >
            {cursor === STEPS.length - 1 ? "Restart replay" : "Next station"}
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-12">
        <ol className="border-b border-line md:col-span-4 md:border-b-0 md:border-r">
          {STEPS.map((item, i) => {
            const on = i === cursor;
            const done = i < cursor;
            return (
              <li key={item.id} className="border-b border-line last:border-b-0">
                <button
                  type="button"
                  onClick={() => setCursor(i)}
                  className={cn(
                    "flex min-h-14 w-full items-center gap-3 px-5 text-left text-sm transition-colors duration-150",
                    on ? "bg-night text-night-fg" : "text-muted hover:bg-paper-2/60 hover:text-ink",
                  )}
                >
                  <span
                    className={cn(
                      "w-4 shrink-0 border-t",
                      on ? "border-night-signal" : done ? "border-ink" : "border-line",
                    )}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs opacity-70">0{i + 1}</span>
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <div className="px-6 py-8 md:col-span-8 sm:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal">
            {step.label} · {cursor + 1} / {STEPS.length}
          </p>
          <h4 className="mt-3 font-display text-2xl tracking-[-0.02em]">{step.title}</h4>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{step.detail}</p>
          <dl className="mt-8 grid gap-4">
            <div className="border-t border-line pt-3">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                BLAKE3 hash (64 hex)
              </dt>
              <dd className="mt-1 break-all font-mono text-xs text-ink-soft">
                {current.hash}
              </dd>
            </div>
            <div className="border-t border-line pt-3">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Parent hash
              </dt>
              <dd className="mt-1 break-all font-mono text-xs text-ink-soft">
                {cursor === 0 ? "genesis (0000...0000)" : current.parent}
              </dd>
            </div>
          </dl>
          <p className="mt-6 text-xs text-muted">
            The Cush Blockchain uses quantum resistant BLAKE3 hash chains with zero RSA in the stack.
            This walkthrough uses illustrative transaction data to demonstrate the replay a supervisor is shown.
          </p>
        </div>
      </div>
    </div>
  );
}
