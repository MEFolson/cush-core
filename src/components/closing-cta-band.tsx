import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function ClosingCtaBand({
  eyebrow = "Principal briefing",
  title,
  body,
  secondaryHref,
  secondaryLabel,
}: {
  eyebrow?: string;
  title: string;
  body: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="border-t border-night-line bg-night text-night-fg">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:items-center lg:py-20">
        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-night-signal">
            {eyebrow}
          </p>
          <h2 className="mt-4 max-w-[20ch] font-display text-3xl font-normal leading-tight sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-night-muted">
            {body}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <Button asChild size="lg" variant="invert">
            <Link to="/briefing">Book a principal briefing</Link>
          </Button>
          {secondaryHref && secondaryLabel ? (
            <Button asChild size="lg" variant="nightOutline">
              <Link to={secondaryHref}>{secondaryLabel}</Link>
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
