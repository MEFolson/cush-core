import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { CopySection } from "@/components/copy-section";
import { CostModelSlider } from "@/components/cost-model-slider";
import { PrincipalsBand } from "@/components/principals-band";
import { ClosingCtaBand } from "@/components/closing-cta-band";
import { pageMeta } from "@/lib/page-meta";
import { brandsEcho, customerNetwork } from "@/lib/copy-v2";
import { institutions } from "@/lib/site";

export const Route = createFileRoute("/institutions")({
  head: () =>
    pageMeta({
      title: "Institutions",
      description:
        "Cush Core for global banks, Tier 1 institutions, digital brands, correspondents, and central banks. Sidecar, replatform, or greenfield under your licence.",
      path: "/institutions",
      image: "/og-institutions.jpg",
      imageAlt: "Cush Core for global Tier 1 banks, payment institutions and central banks",
    }),
  component: InstitutionsPage,
});

function InstitutionsPage() {
  return (
    <SiteShell>
      <PageIntro
        folio="04"
        kicker="Institutions"
        title="For the house that must still explain the books."
        lead="Cush Core is licensable by banks, payment companies, and governments. The buyer is the institution that sits with the supervisor, the correspondent, and the board."
      />

      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid max-w-6xl lg:grid-cols-12">
          <figure className="border-b border-line px-5 py-10 sm:px-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:py-16">
            <img
              src="/images/global-towers.webp"
              alt="Institutional skyline representing global banks and Tier 1 financial institutions"
              className="aspect-[4/5] w-full object-cover"
              width={1400}
              height={787}
              loading="lazy"
            />
            <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Plate · Institutional mandate
            </figcaption>
          </figure>
          <div className="px-5 py-12 sm:px-8 lg:col-span-7 lg:py-16 lg:pl-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">The meeting</p>
            <p className="mt-5 max-w-[36ch] font-display text-3xl font-normal leading-snug sm:text-4xl">
              Your licence. Your brand. Your books.
            </p>
            <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-muted">
              Global banks, Tier 1 institutions, correspondent networks and central banks cannot
              hand their system of record to a multi tenant SaaS vendor. Cush Core is licensable
              core banking infrastructure going into production in 2027, designed to run sidecar
              beside incumbent estates or power greenfield regulated entities from day one.
            </p>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-muted">
              Cush Payments is designed to run on Cush Core as a consumer payments brand, while
              banks and central banks license Cush Core directly under their own supervision and brand.
            </p>
          </div>
        </div>
      </section>

      {/* Mandates list */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto hidden max-w-6xl grid-cols-12 px-8 lg:grid">
          <p className="col-span-1 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">No.</p>
          <p className="col-span-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Institution</p>
          <p className="col-span-7 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Stance</p>
        </div>
        <ul className="mx-auto max-w-6xl border-t border-line">
          {institutions.map((item) => (
            <li key={item.id} id={item.id} className="scroll-mt-24 border-b border-line">
              <details className="group/item details-drawer">
                <summary className="grid min-h-14 cursor-pointer list-none gap-3 px-5 py-8 sm:px-8 lg:grid-cols-12 lg:gap-8 [&::-webkit-details-marker]:hidden">
                  <p className="font-mono text-xs text-signal lg:col-span-1">{item.index}</p>
                  <div className="lg:col-span-4">
                    <h2 className="font-display text-2xl font-normal">{item.name}</h2>
                    <p className="mt-2 text-sm italic text-ink-soft">{item.title}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-signal lg:col-span-7 lg:justify-end">
                    <span aria-hidden="true" className="text-sm leading-none transition-transform duration-150 group-open/item:rotate-45">+</span>
                    <span className="group-open/item:hidden">Read full details</span>
                    <span className="hidden group-open/item:inline">Hide details</span>
                  </span>
                </summary>
                <div className="details-drawer-body grid gap-3 px-5 pb-8 sm:px-8 lg:grid-cols-12 lg:gap-8">
                  <p className="max-w-[65ch] text-sm leading-relaxed text-muted lg:col-span-7 lg:col-start-6">{item.body}</p>
                </div>
              </details>
            </li>
          ))}
        </ul>
        <div className="mx-auto max-w-6xl border-b border-line px-5 py-10 sm:px-8 lg:grid lg:grid-cols-12 lg:gap-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal lg:col-span-5">
            Brands and entities
          </p>
          <p className="mt-3 max-w-[65ch] font-display text-2xl font-normal leading-snug lg:col-span-7 lg:mt-0">
            {brandsEcho}
          </p>
        </div>
      </section>

      {/* Interactive Operating Cost Model Slider */}
      <section className="border-b border-line bg-paper-2/50 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <CostModelSlider headingLevel="h2" />
        </div>
      </section>

      <CopySection block={customerNetwork} />

      {/* Principals Band */}
      <PrincipalsBand />

      <ClosingCtaBand
        eyebrow="Institutional licensing"
        title="Walk the stack against your mandate."
        body="If you run an international, correspondent, central bank or multi entity book, book a private briefing directly with the principals."
        secondaryHref="/platform"
        secondaryLabel="Configure a product blueprint"
      />
    </SiteShell>
  );
}
