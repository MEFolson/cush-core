import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { BriefingForm } from "@/components/briefing-form";
import { pageMeta } from "@/lib/page-meta";

const cover = [
  { index: "01", line: "The four layer control plane and zero RSA BLAKE3 ledger." },
  { index: "02", line: "Product blueprints for the licences you already hold." },
  { index: "03", line: "A live replayed instruction from Faster Payments to settlement." },
  { index: "04", line: "Multi entity isolation, commercial model and 2027 production roadmap." },
];

export const Route = createFileRoute("/briefing")({
  head: () =>
    pageMeta({
      title: "Book a principal briefing",
      description:
        "A private working session on the Cush Core control plane for bank CIOs, CISOs, heads of payments, regulators, central banks and banking infrastructure investors.",
    }),
  component: BriefingPage,
});

function BriefingPage() {
  return (
    <SiteShell>
      <PageIntro
        folio="06"
        kicker="Principal briefing"
        title="Sit down with the principals."
        lead="A private working session on the Cush Core control plane for bank CIOs, CISOs, heads of payments, regulators, central banks and banking infrastructure investors. No sales theatre and no public waitlist. A principal replies directly."
      />

      {/* Subtle architectural banner using hero-london.webp */}
      <section className="relative overflow-hidden border-b border-night-line bg-night text-night-fg">
        <div className="pointer-events-none absolute inset-0 opacity-25">
          <img
            src="/images/hero-london.webp"
            alt=""
            width={1600}
            height={900}
            loading="eager"
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-night via-night/90 to-night/75" />
        </div>
        <ol className="relative mx-auto grid max-w-6xl sm:grid-cols-2 lg:grid-cols-4">
          {cover.map((item) => (
            <li
              key={item.index}
              className="border-b border-night-line px-5 py-7 last:border-b-0 sm:px-8 lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <p className="font-mono text-xs text-night-signal">{item.index}</p>
              <p className="mt-3 max-w-[28ch] text-sm leading-relaxed text-night-fg/95">{item.line}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-normal">Request a private session</h2>
            <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-muted">
              Choose the track that fits your mandate. Not a waitlist. A principal replies directly.
            </p>
            <div className="mt-8">
              <BriefingForm />
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
