import { Link } from "@tanstack/react-router";
import { leadership } from "@/lib/site";
import { Button } from "@/components/ui/button";

export function PrincipalsBand() {
  return (
    <section className="border-b border-line bg-paper-2/60 text-ink">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
              Principals & governance
            </p>
            <h2 className="mt-4 max-w-[20ch] font-display text-3xl font-normal leading-tight sm:text-4xl">
              Built by bankers who have sat the examination.
            </h2>
            <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-muted">
              Global banks and central banks buy institutional pedigree and supervisory readiness
              first. The principals leading Cush Core have built banking infrastructure, chaired
              payments boards, and sat across from regulators.
            </p>
          </div>
          <div className="lg:col-span-5">
            <figure className="overflow-hidden border border-line bg-night">
              <img
                src="/images/boardroom.webp"
                alt="Institutional boardroom prepared for executive and supervisory review"
                width={1400}
                height={787}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover opacity-90"
              />
            </figure>
          </div>
        </div>

        <ul className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {leadership.map((person) => (
            <li key={person.name} className="flex flex-col border-t border-line pt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-signal">
                {person.role}
              </p>
              <h3 className="mt-2 font-display text-2xl font-normal text-ink">
                {person.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{person.line}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-xl text-ink">
              Regulatory and Architecture Briefing Pack
            </p>
            <p className="mt-1 text-sm text-muted">
              Shared directly with bank CIOs, CISOs, supervisors and institutional investors following a principal briefing.
            </p>
          </div>
          <Button asChild>
            <Link to="/briefing">Request briefing pack</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
