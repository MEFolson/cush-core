import { createFileRoute } from "@tanstack/react-router";
import { Fragment } from "react";
import { PageIntro } from "@/components/page-intro";
import { SiteShell } from "@/components/site-shell";
import { biggestSecretInBanking as article } from "@/lib/articles";
import { pageMeta, SITE_ORIGIN } from "@/lib/page-meta";

const PATH = "/insights/the-biggest-secret-in-banking";
const URL = `${SITE_ORIGIN}${PATH}`;
const IMAGE = `${SITE_ORIGIN}/og-biggest-secret-in-banking.jpg`;
const DESCRIPTION =
  "Matthew Ekow Folson on the biggest secret in banking: ledgers that can be tampered with internally, and why Cush Core built an immutable, quantum resistant BLAKE3 append only ledger.";
const PUBLISHED = "2026-12-22T08:17:00Z";
const KEYWORDS = [
  "core banking",
  "banking ledger",
  "immutable ledger",
  "BLAKE3",
  "quantum resistant ledger",
  "financial integrity",
  "banking infrastructure",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: article.title,
  description: DESCRIPTION,
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  inLanguage: "en-GB",
  author: {
    "@type": "Person",
    name: "Matthew Ekow Folson",
    jobTitle: "Founder and Group CEO",
    worksFor: { "@type": "Organization", name: "Cush", url: SITE_ORIGIN },
  },
  publisher: {
    "@type": "Organization",
    name: "Cush Core",
    url: SITE_ORIGIN,
    logo: { "@type": "ImageObject", url: `${SITE_ORIGIN}/brand/lockup.png` },
  },
  mainEntityOfPage: { "@type": "WebPage", "@id": URL },
  url: URL,
  image: [IMAGE],
  articleSection: "Banking Infrastructure",
  keywords: KEYWORDS.join(", "),
};

export const Route = createFileRoute("/insights/the-biggest-secret-in-banking")({
  head: () => {
    const meta = pageMeta({
      title: article.title,
      description: DESCRIPTION,
      path: PATH,
      image: IMAGE,
      imageAlt: "The biggest secret in banking, by Matthew Ekow Folson, Cush Core Insights",
      type: "article",
      article: {
        publishedTime: PUBLISHED,
        modifiedTime: PUBLISHED,
        author: "Matthew Ekow Folson",
        section: "Banking Infrastructure",
        tags: KEYWORDS,
      },
    });
    return {
      ...meta,
      scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
    };
  },
  component: ArticlePage,
});

/** Renders paragraph text, turning the visible "cush-core.com" into a link to the site. */
function LinkedText({ text }: { text: string }) {
  const parts = text.split(/(cush-core\.com)/g);
  return (
    <>
      {parts.map((part, i) =>
        part === "cush-core.com" ? (
          <a
            key={i}
            href="https://cush-core.com"
            className="underline decoration-line underline-offset-4 hover:text-signal"
          >
            cush-core.com
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

function ArticlePage() {
  return (
    <SiteShell>
      <PageIntro
        folio="Insights"
        kicker={article.byline}
        title={article.title}
        lead={article.standfirst}
      />
      <article className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
          <div className="max-w-[68ch] lg:ml-[25%] lg:pl-12">
            {article.blocks.map((b, i) =>
              b.kind === "h2" ? (
                <h2 key={i} className="mt-12 font-display text-2xl font-normal first:mt-0">
                  {b.text}
                </h2>
              ) : (
                <p key={i} className="mt-5 text-base leading-relaxed">
                  <LinkedText text={b.text} />
                </p>
              ),
            )}
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
