import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { ExamFaq } from "@/components/exam-faq";
import { ClosingCtaBand } from "@/components/closing-cta-band";
import { CopyAddition, CopySection } from "@/components/copy-section";
import { pageMeta } from "@/lib/page-meta";
import { DetailsDrawer } from "@/components/details-drawer";
import {
  accessControl,
  authentication,
  complianceByDesign,
  cushBlockchain,
  examinerNode,
  objectLedger,
  observability,
  oneRecord,
  securityLayers,
} from "@/lib/copy-v2";
import { leadership, trustPoints } from "@/lib/site";

export const Route = createFileRoute("/trust")({
  head: () =>
    pageMeta({
      title: "Governance & Trust",
      description:
        "Post quantum by design to NIST FIPS 203 and FIPS 204, with BLAKE3 ledger hash chains and no RSA anywhere in our stack. Built to be examined.",
      path: "/trust",
      image: "/og-trust.jpg",
      imageAlt: "Cush Core Cryptography and Trust: NIST FIPS 203 and FIPS 204 post quantum cryptography, BLAKE3 hash chains, and no RSA",
    }),
  component: TrustPage,
});

function TrustPage() {
  return (
    <SiteShell>
      <PageIntro
        folio="05"
        kicker="Governance"
        title="Built to be examined."
        lead="Every payment is recorded. Every decision can be replayed. The ledger is the evidence a supervisor, an auditor, and a correspondent bank can sit with."
      />

      {/* Top-of-page Deep Navy Authority Callout: Zero RSA / Quantum Resistant */}
      <section className="border-b border-night-line bg-night text-night-fg">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:items-center lg:py-16">
          <div className="lg:col-span-8">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-night-signal">
              <ShieldCheck className="size-4 text-emerald-400" aria-hidden="true" />
              Cryptographic posture · FIPS 203 · FIPS 204 · Zero RSA
            </p>
            <h2 className="mt-4 max-w-[22ch] font-display text-3xl font-normal leading-tight sm:text-4xl">
              Post quantum by design. No RSA anywhere in our stack.
            </h2>
            <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-night-muted">
              Cush Core is post quantum by design. Our CTO, Jose Luis Caldeira, built it as such, to the
              NIST post quantum standards FIPS 203 and FIPS 204. There is no RSA anywhere in our stack.
              ML-KEM (FIPS 203) protects confidentiality against &ldquo;harvest now, decrypt later&rdquo;
              exposure, ML-DSA (FIPS 204) provides post quantum digital signatures, and BLAKE3 hash
              chains provide continuous, tamper evident integrity across every posting in the Cush
              Blockchain.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <Button asChild variant="invert" size="lg">
              <Link to="/sandbox">Test BLAKE3 tamper detection</Link>
            </Button>
            <Button asChild variant="nightOutline">
              <Link to="/briefing">Book a supervisory session</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Evidence & Ledger section with ledger-paper.webp */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid max-w-6xl lg:grid-cols-12">
          <div className="border-b border-line px-5 py-12 sm:px-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:py-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">Ledger</p>
            <h2 className="mt-4 font-display text-3xl font-normal">The book is the evidence.</h2>
            <p className="mt-5 max-w-[44ch] text-sm leading-relaxed text-muted">
              The design writes every posting to the Cush Blockchain, a permissioned, immutable
              ledger hash linked with BLAKE3, which is quantum resistant. Multi entity books across
              companies, countries, and currencies sit under rules the institution writes.
            </p>
            <figure className="mt-8 overflow-hidden border border-line bg-paper-2">
              <img
                src="/images/ledger-paper.webp"
                alt="Bound institutional ledger representing permanent, auditable record keeping"
                width={1400}
                height={933}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
              <figcaption className="border-t border-line px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                Plate · Permanent book of record
              </figcaption>
            </figure>
          </div>
          <dl className="lg:col-span-7">
            {trustPoints.map((item) => (
              <div key={item.title} className="border-b border-line last:border-b-0">
                <details className="group/item details-drawer">
                  <summary className="grid min-h-14 cursor-pointer list-none gap-2 px-5 py-7 sm:px-10 lg:grid-cols-12 lg:gap-6 [&::-webkit-details-marker]:hidden">
                    <dt className="font-display text-xl lg:col-span-9">{item.title}</dt>
                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-signal lg:col-span-3 lg:justify-end">
                      <span aria-hidden="true" className="text-sm leading-none transition-transform duration-150 group-open/item:rotate-45">+</span>
                      <span className="group-open/item:hidden">Read full details</span>
                      <span className="hidden group-open/item:inline">Hide details</span>
                    </span>
                  </summary>
                  <dd className="details-drawer-body max-w-[60ch] px-5 pb-7 text-sm leading-relaxed text-muted sm:px-10">{item.body}</dd>
                </details>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CopySection block={examinerNode} />
      <CopySection block={oneRecord} />
      <CopySection block={objectLedger} />
      <CopySection block={cushBlockchain} />

      <section className="border-b border-line bg-paper-2/40">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">Lineage</p>
            <h2 className="mt-4 font-display text-3xl font-normal">Controls the officer already knows.</h2>
          </div>
          <div className="max-w-[65ch] space-y-5 text-base leading-relaxed text-muted lg:col-span-8">
            <p>
              Designed for KYC, AML, PSD2, and DORA aligned controls. Architecture
              prepared for PRA, MAS, and other sandbox programmes, and for licences
              in more than one country. Preparation is a design claim. It is not a
              licence already granted.
            </p>
            <DetailsDrawer className="pt-2" label="View technical notes" hideLabel="Hide technical notes">
              <div className="space-y-5">
                <p>
                  Direct CHAPS lineage: the founder led the first non bank PSP onboarded
                  by the Bank of England as a Direct CHAPS member.
                </p>
                <p>
                  Multi jurisdiction books: UK Ltd, Singapore Pte, and US Inc. Isolation
                  on one control plane, not three vendor estates.
                </p>
              </div>
              <div className="grid gap-8 pt-8 sm:grid-cols-2">
                <CopyAddition block={complianceByDesign} />
                <CopyAddition block={securityLayers} />
                <CopyAddition block={authentication} />
                <CopyAddition block={accessControl} />
                <CopyAddition block={observability} />
              </div>
            </DetailsDrawer>
          </div>
        </div>
      </section>

      {/* Principals */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">Principals</p>
          <h2 className="mt-3 font-display text-3xl font-normal">Who sits at the table.</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {leadership.map((person) => (
              <li key={person.name} className="border-t border-line pt-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-signal">
                  {person.role}
                </p>
                <h3 className="mt-2 font-display text-2xl font-normal">{person.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{person.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Examination FAQ */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
            Examination questions
          </p>
          <h2 className="mt-3 font-display text-3xl font-normal">
            Questions a CIO, CISO or supervisor will ask first.
          </h2>
          <div className="mt-8">
            <ExamFaq />
          </div>
        </div>
      </section>

      <ClosingCtaBand
        eyebrow="Supervisory & CISO review"
        title="Book a supervisory session with the principals."
        body="Walk through the BLAKE3 examiner view, zero RSA cryptography, multi jurisdiction isolation and DORA aligned audit replay."
        secondaryHref="/sandbox"
        secondaryLabel="Try the tamper demo"
      />
    </SiteShell>
  );
}
