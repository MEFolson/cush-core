import { site } from "./site";

export const SITE_ORIGIN = "https://cush-core.com";

const OG_IMAGE = `${SITE_ORIGIN}/og-home.jpg`;

function absolute(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

export interface PageMetaInput {
  title: string;
  description: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  article?: {
    publishedTime: string;
    modifiedTime?: string;
    author: string;
    section?: string;
    tags?: string[];
  };
}

export function pageMeta({
  title,
  description,
  path,
  image,
  imageAlt,
  type = "website",
  article,
}: PageMetaInput) {
  const fullTitle = title.includes(site.name) ? title : `${title} · ${site.name}`;
  const ogImage = image ? absolute(image) : OG_IMAGE;
  const url = path ? absolute(path) : undefined;
  const meta: Array<Record<string, string>> = [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:type", content: type },
    { property: "og:site_name", content: site.name },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:image", content: ogImage },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:type", content: "image/jpeg" },
  ];
  if (url) meta.push({ property: "og:url", content: url });
  if (imageAlt) meta.push({ property: "og:image:alt", content: imageAlt });
  if (article) {
    meta.push(
      { property: "article:published_time", content: article.publishedTime },
      { property: "article:author", content: article.author },
    );
    if (article.modifiedTime)
      meta.push({ property: "article:modified_time", content: article.modifiedTime });
    if (article.section) meta.push({ property: "article:section", content: article.section });
    for (const tag of article.tags ?? []) meta.push({ property: "article:tag", content: tag });
  }
  meta.push(
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImage },
  );
  if (imageAlt) meta.push({ name: "twitter:image:alt", content: imageAlt });
  return {
    meta,
    links: url ? [{ rel: "canonical", href: url }] : [],
  };
}
