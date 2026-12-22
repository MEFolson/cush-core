import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { nav, sandbox, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Mark } from "@/components/mark";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 text-ink backdrop-blur-sm">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          to="/"
          aria-label={`${site.name} home`}
          className="inline-flex min-h-11 items-center"
          onClick={() => setOpen(false)}
        >
          <Mark />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "inline-flex min-h-11 items-center text-sm transition-colors",
                pathname === item.href || (item.href === "/insights" && pathname.startsWith("/insights"))
                  ? "text-ink underline decoration-signal decoration-2 underline-offset-8"
                  : "text-muted hover:text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to={sandbox.href}
            title={sandbox.title}
            className={cn(
              "inline-flex min-h-11 items-center gap-1.5 text-sm transition-colors",
              pathname === sandbox.href
                ? "text-ink underline decoration-signal decoration-2 underline-offset-8"
                : "text-muted hover:text-ink",
            )}
          >
            <span className="inline-block size-1.5 rounded-full bg-signal" aria-hidden="true" />
            {sandbox.label}
          </Link>
          <Button asChild>
            <Link to="/briefing">Book a principal briefing</Link>
          </Button>
        </nav>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center border border-line text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-line bg-paper px-5 pb-6 pt-2 lg:hidden"
        >
          <ul className="divide-y divide-line">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex min-h-12 items-center text-base",
                    pathname === item.href ? "font-medium text-ink" : "text-muted",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to={sandbox.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex min-h-12 items-center gap-2 text-base",
                  pathname === sandbox.href ? "font-medium text-ink" : "text-muted",
                )}
              >
                <span className="inline-block size-1.5 rounded-full bg-signal" aria-hidden="true" />
                {sandbox.label}
              </Link>
            </li>
          </ul>
          <div className="mt-4">
            <Button asChild className="w-full">
              <Link to="/briefing" onClick={() => setOpen(false)}>
                Book a principal briefing
              </Link>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
