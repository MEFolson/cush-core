import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { ClosingCtaBand } from "@/components/closing-cta-band";
import { articles } from "@/lib/articles";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/insights/")({
  head: () =>
    pageMeta({
      title: "Insights",
      description: "Articles from Cush on the design of Cush Core and the Cush Blockchain.",
      path: "/insights",
      image: "/og-insights.jpg",
      imageAlt: "Cush Core Insights and Architectural Research",
    }),
  component: InsightsPage,
});

function InsightsPage() {
  return (
    <SiteShell>
      <PageIntro
        folio="05"
        kicker="Editorial & research"
        title="Insights"
        lead="Notes from the Cush team on how Cush Core and the Cush Blockchain are designed for banks, payment companies and central banks."
      />
      <section className="bg-paper">
        <ul className="mx-auto max-w-6xl">
          {articles.map((a) => (
            <li key={a.slug} className="border-b border-line px-5 py-10 sm:px-8">
              <Link to={a.href} className="group block max-w-[68ch] lg:ml-[25%] lg:pl-12">
                <h2 className="font-display text-2xl font-normal transition-colors group-hover:text-signal sm:text-3xl">
                  {a.title}
                </h2>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  {a.byline}
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">{a.standfirst}</p>
                <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-signal">
                  Read the article
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ClosingCtaBand
        eyebrow="Continue the conversation"
        title="Discuss these architectural notes with the principals."
        body="Book a private working session on the Cush Core control plane, the immutable BLAKE3 ledger, and the 2027 production roadmap."
        secondaryHref="/sandbox"
        secondaryLabel="Try the tamper demo"
      />
    </SiteShell>
  );
}
