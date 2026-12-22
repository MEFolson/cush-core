export type ExecutiveLensId = "cto" | "cfo" | "investor";

export interface LensProofStat {
  value: string;
  label: string;
  detail: string;
}

export interface LensArchitectureItem {
  tag: string;
  title: string;
  detail: string;
}

export interface ExecutiveLensConfig {
  id: ExecutiveLensId;
  label: string;
  shortLabel: string;
  audience: string;
  heroFocus: string;
  proofStats: readonly LensProofStat[];
  architectureHighlights: readonly LensArchitectureItem[];
  defaultAccounts: number;
  defaultDelayMonths: number;
  briefingTrack:
    | "Bank or financial institution"
    | "Central bank or regulator"
    | "Institutional investor";
  boardroomThesis: string;
  boardroomBullets: readonly string[];
}

export const EXECUTIVE_LENSES: Record<ExecutiveLensId, ExecutiveLensConfig> = {
  cto: {
    id: "cto",
    label: "Bank / CTO",
    shortLabel: "Bank / CTO",
    audience: "Chief Technology Officers, Chief Architects and Heads of Payments",
    heroFocus:
      "Replace brittle batch reconciliation with one double entry ledger, deterministic settlement rails and governed AI that never holds write credentials to the book.",
    proofStats: [
      {
        value: "One book",
        label: "Single ledger",
        detail:
          "Accounts, cards, treasury and global payment rails settled on one double entry ledger.",
      },
      {
        value: "BLAKE3",
        label: "Quantum resistant ledger",
        detail:
          "Append only object ledger with BLAKE3 hash chains and zero RSA anywhere in the stack.",
      },
      {
        value: "Zero write AI",
        label: "Governed intelligence",
        detail:
          "AI operates strictly in an advisory capacity with deterministic policy gates before posting.",
      },
      {
        value: "2027",
        label: "Production target",
        detail: "Licensable AI native banking core going into production in 2027.",
      },
    ],
    architectureHighlights: [
      {
        tag: "Coexistence",
        title: "Sidecar deployment beside legacy rails",
        detail:
          "Launch new accounts, cards or treasury products on Cush Core without a weekend big bang cutover.",
      },
      {
        tag: "Precision",
        title: "Exact NUMERIC(24,8) double entry kernel",
        detail:
          "Zero floating point drift and atomic posting envelopes across every currency and corridor.",
      },
      {
        tag: "Verification",
        title: "Cryptographic replay on demand",
        detail:
          "Every posting chains its payload to its parent BLAKE3 hash so corruption is detected immediately.",
      },
    ],
    defaultAccounts: 5_000_000,
    defaultDelayMonths: 18,
    briefingTrack: "Bank or financial institution",
    boardroomThesis:
      "Consolidate core banking, payments routing, cryptographic auditability and governed AI into a single licensable control plane designed for global Tier 1 banks and central banks.",
    boardroomBullets: [
      "Single double entry ledger across retail, commercial, cards, treasury and multi rail settlement.",
      "Append only BLAKE3 hash chains with zero RSA dependency, delivering cryptographic tamper detection.",
      "Advisory AI constrained behind deterministic policy gates with zero direct write access to ledger state.",
      "Sidecar coexistence path allowing phased product migration without high risk weekend cutovers.",
    ],
  },
  cfo: {
    id: "cfo",
    label: "CFO / Risk",
    shortLabel: "CFO / Risk",
    audience: "Chief Financial Officers, Chief Risk Officers and Transformation Leads",
    heroFocus:
      "Collapse forty vendor maintenance estates into one auditable platform and quantify the illustrative cost of delaying core modernisation.",
    proofStats: [
      {
        value: "~$1 vs $25+",
        label: "Illustrative monthly cost",
        detail:
          "Illustrative Cush Core model per active account per month versus legacy retail core benchmarks.",
      },
      {
        value: "One vendor",
        label: "Estate consolidation",
        detail:
          "Core ledger, payment connectivity, reconciliation and compliance evidence under one roof.",
      },
      {
        value: "BLAKE3",
        label: "Quantum resistant audit",
        detail:
          "Immutable append only BLAKE3 ledger hash chains eliminate manual audit assembly.",
      },
      {
        value: "2027",
        label: "Production target",
        detail: "Licensable AI native banking core going into production in 2027.",
      },
    ],
    architectureHighlights: [
      {
        tag: "Economics",
        title: "Illustrative operating cost compression",
        detail:
          "Model annual operating spend and the illustrative cost of every quarter spent maintaining stitched legacy vendors.",
      },
      {
        tag: "Controls",
        title: "Deterministic mandate enforcement",
        detail:
          "Dual control thresholds, sanctions screening and licence boundaries execute inside the core before funds move.",
      },
      {
        tag: "Reconciliation",
        title: "Continuous cryptographic proof",
        detail:
          "Replace overnight batch breaks with an append only ledger where every entry balances to zero at posting time.",
      },
    ],
    defaultAccounts: 1_000_000,
    defaultDelayMonths: 12,
    briefingTrack: "Bank or financial institution",
    boardroomThesis:
      "Reduce structural technology run cost and operational risk by replacing multi vendor reconciliation estates with one deterministic, append only banking core.",
    boardroomBullets: [
      "Illustrative operating model compares $25 per active account per month legacy benchmarks against a $1 Cush Core target model.",
      "Every quarter of deferred core replacement compounds illustrative legacy run spend and reconciliation overhead.",
      "Deterministic policy gates enforce sanctions, limits and dual control before any debit or credit is sealed.",
      "Append only ledger history with BLAKE3 hash chains provides verifiable financial state for internal audit and board risk committees.",
    ],
  },
  investor: {
    id: "investor",
    label: "Investor / Examiner",
    shortLabel: "Investor / Examiner",
    audience: "Banking Infrastructure Investors, Supervisors and Central Bank Examiners",
    heroFocus:
      "Inspect a licensable core designed from first principles for cryptographic verifiability, deterministic AI governance and global institutional scale.",
    proofStats: [
      {
        value: "Licensable",
        label: "Global infrastructure",
        detail:
          "Built for Tier 1 banks, payment institutions and central banks worldwide, going into production in 2027.",
      },
      {
        value: "BLAKE3",
        label: "Quantum resistant ledger",
        detail:
          "Every ledger posting is hash chained with BLAKE3 and zero RSA so supervisory replay is deterministic.",
      },
      {
        value: "Hard boundary",
        label: "Governed AI plane",
        detail:
          "Models produce verifiable traces and proposals but can never mutate balances or bypass policy.",
      },
      {
        value: "One book",
        label: "Category shift",
        detail:
          "Moves beyond mutable row cloud cores to an append only, cryptographically sealed system of record.",
      },
    ],
    architectureHighlights: [
      {
        tag: "Differentiation",
        title: "Beyond mutable row cloud cores",
        detail:
          "Cloud cores that rely on mutable SQL rows still bolt on external audit logs; Cush Core seals integrity into the ledger itself.",
      },
      {
        tag: "Supervision",
        title: "Examiner ready replay",
        detail:
          "Inspect exact posting history, offsetting reversals and AI advisory traces without trusting a mutable database dump.",
      },
      {
        tag: "Deployment",
        title: "Multi entity sovereign isolation",
        detail:
          "Designed to run inside each institution’s own jurisdictional perimeter and cloud or sovereign tenancy.",
      },
    ],
    defaultAccounts: 2_500_000,
    defaultDelayMonths: 24,
    briefingTrack: "Institutional investor",
    boardroomThesis:
      "Cush Core introduces a new architectural category for global banking infrastructure: a licensable, append only, quantum resistant BLAKE3 ledger paired with strictly governed AI.",
    boardroomBullets: [
      "Architectural step change beyond both legacy mainframes and mutable row cloud cores.",
      "Every balance change is an append only double entry envelope sealed into a quantum resistant BLAKE3 hash chain.",
      "Zero RSA anywhere in the cryptographic stack, reducing long horizon cryptographic migration exposure.",
      "Licensable software going into production in 2027, designed to run under each institution’s own regulatory perimeter.",
    ],
  },
};

export const EXECUTIVE_LENS_LIST: readonly ExecutiveLensConfig[] = [
  EXECUTIVE_LENSES.cto,
  EXECUTIVE_LENSES.cfo,
  EXECUTIVE_LENSES.investor,
];

export function parseExecutiveLens(value: string | null | undefined): ExecutiveLensId {
  if (value === "cto" || value === "cfo" || value === "investor") {
    return value;
  }
  return "cto";
}

export const LEGACY_MONTHLY_USD = 25;
export const CUSH_MONTHLY_USD = 1;

export function computeIllustrativeEconomics(accounts: number, delayMonths: number) {
  const safeAccounts = Math.max(100_000, Math.min(20_000_000, Math.round(accounts)));
  const safeDelay = Math.max(3, Math.min(36, Math.round(delayMonths)));
  const legacyAnnual = safeAccounts * LEGACY_MONTHLY_USD * 12;
  const cushAnnual = safeAccounts * CUSH_MONTHLY_USD * 12;
  const annualDelta = legacyAnnual - cushAnnual;
  const monthlyDelta = annualDelta / 12;
  const costOfDelay = monthlyDelta * safeDelay;
  return {
    accounts: safeAccounts,
    delayMonths: safeDelay,
    legacyAnnual,
    cushAnnual,
    annualDelta,
    monthlyDelta,
    costOfDelay,
  };
}

export function formatUsdCompact(amount: number): string {
  if (amount >= 1_000_000_000) {
    return `$${(amount / 1_000_000_000).toFixed(2)}B`;
  }
  if (amount >= 1_000_000) {
    return `$${(amount / 1_000_000).toFixed(1)}M`;
  }
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}

export function formatAccountsCompact(n: number): string {
  if (n >= 1_000_000) {
    const m = n / 1_000_000;
    return `${Number.isInteger(m) ? m : m.toFixed(1)}M`;
  }
  return `${Math.round(n / 1_000)}k`;
}
