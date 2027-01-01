import { Link } from "@tanstack/react-router";
import { nav, sandbox, site } from "@/lib/site";
import { Mark } from "@/components/mark";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper text-ink">
      <div className="border-b border-line bg-paper-2/70">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border border-line bg-paper px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
              Going into production in 2027
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Licensable AI native core · Built in code v1 · Quantum resistant BLAKE3 ledger
            </span>
          </div>
          <Link
            to="/briefing"
            className="inline-flex min-h-11 items-center font-mono text-[11px] uppercase tracking-[0.14em] text-signal underline underline-offset-4 hover:text-ink sm:min-h-0"
          >
            Book a principal briefing
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Mark />
          <p className="mt-6 max-w-[46ch] text-sm leading-relaxed text-muted">
            Cush Core is a licensable, AI native core banking platform built for
            banks, payment companies and central banks worldwide. The institution
            keeps its brand, its mandate, and its books.
          </p>
          <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-muted">
            Cush Payments is designed to run on Cush Core. This site is not the
            consumer payments site.{" "}
            <a
              className="text-ink underline decoration-signal underline-offset-4"
              href="https://cushpayments.com"
              target="_blank"
              rel="noreferrer"
            >
              cushpayments.com
            </a>
            {" · "}
            <a
              className="text-ink underline decoration-signal underline-offset-4"
              href="https://cushpayments.com/core"
              target="_blank"
              rel="noreferrer"
            >
              /core
            </a>
          </p>
        </div>
        <div className="lg:col-span-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">Explore</p>
          <ul className="mt-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className="inline-flex min-h-11 items-center text-sm underline decoration-line underline-offset-4 hover:decoration-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to={sandbox.href}
                className="inline-flex min-h-11 items-center text-sm underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                {sandbox.label}
              </Link>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">Briefings</p>
          <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-muted">
            Private walkthroughs for bank CIOs, CISOs, heads of payments, regulators,
            central banks and banking infrastructure investors. Not a waitlist. A
            principal replies directly.
          </p>
          <p className="mt-5">
            <Link
              to="/briefing"
              className="inline-flex min-h-11 items-center text-sm font-medium text-ink underline decoration-signal underline-offset-4 hover:text-signal"
            >
              Book a principal briefing
            </Link>
          </p>
          <p className="mt-3 text-xs text-muted">
            For AI readers:{" "}
            <a
              href="/company.md"
              className="underline decoration-line underline-offset-4 hover:text-ink"
            >
              /company.md
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} Matthew Folson trading as Cush (United Kingdom). Incorporation in progress.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-4">
            <Link to="/privacy" className="underline decoration-line underline-offset-4 hover:text-ink">
              Privacy
            </Link>
            <Link to="/terms" className="underline decoration-line underline-offset-4 hover:text-ink">
              Terms
            </Link>
            <Link to="/legal" className="underline decoration-line underline-offset-4 hover:text-ink">
              Legal
            </Link>
            <span>No RSA anywhere in our stack</span>
          </nav>
        </div>
      </div>
    </footer>
  );
}
