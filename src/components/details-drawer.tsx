import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Understated progressive disclosure drawer built on native details and summary.
 * Children always stay in the DOM (reachable by search engines, find in page and print),
 * and open in one click. Labels are plain British English with no hyphens or dashes.
 */
export function DetailsDrawer({
  label = "Read full details",
  hideLabel = "Hide details",
  children,
  className,
  tone = "paper",
  id,
}: {
  label?: string;
  hideLabel?: string;
  children: ReactNode;
  className?: string;
  tone?: "paper" | "night";
  id?: string;
}) {
  const night = tone === "night";
  return (
    <details id={id} className={cn("group/drawer details-drawer", className)}>
      <summary
        className={cn(
          "inline-flex min-h-11 cursor-pointer list-none items-center gap-2 py-1 font-mono text-xs uppercase tracking-[0.14em] underline decoration-1 underline-offset-[6px] transition-colors sm:min-h-10 [&::-webkit-details-marker]:hidden",
          night
            ? "text-night-signal decoration-night-line hover:text-night-fg hover:decoration-night-fg"
            : "text-signal decoration-line hover:text-ink hover:decoration-signal",
        )}
      >
        <span
          aria-hidden="true"
          className="inline-block text-sm leading-none transition-transform duration-150 group-open/drawer:rotate-45"
        >
          +
        </span>
        <span className="group-open/drawer:hidden">{label}</span>
        <span className="hidden group-open/drawer:inline">{hideLabel}</span>
      </summary>
      <div className="details-drawer-body pt-4">{children}</div>
    </details>
  );
}
