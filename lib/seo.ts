import type { Metadata } from "next";
import { site } from "@/site.config";

export const OG_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: site.name };

export const absolute = (path: string) => new URL(path, site.url).toString();

/** Cut at a word boundary, at about the length search results show. */
export function clip(text: string, max = 160) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ") > 0 ? cut.lastIndexOf(" ") : cut.length) + "…";
}

type PageMeta = {
  /** Omit on the home page, which uses the layout's default title. */
  title?: string;
  description: string;
  path: string;
  article?: { published: string; modified: string; tags: string[]; lang: "ar" | "en" };
};

/**
 * Canonical URL, Open Graph and X card for one page. Next replaces (not merges)
 * `openGraph` and `alternates` between layout and page, so each page needs all of it.
 */
export function pageMetadata({ title, description, path, article }: PageMeta): Metadata {
  const shared = {
    title: title ?? site.title,
    description,
    url: path,
    siteName: site.name,
    images: [OG_IMAGE],
  };
  return {
    ...(title ? { title } : {}),
    description,
    ...(article?.tags.length ? { keywords: article.tags } : {}),
    alternates: {
      canonical: path,
      types: { "application/rss+xml": [{ url: "/feed.xml", title: site.name }] },
    },
    openGraph: article
      ? {
          ...shared,
          type: "article",
          locale: article.lang === "ar" ? "ar_EG" : "en_US",
          publishedTime: article.published,
          modifiedTime: article.modified,
          authors: [site.fullName],
          tags: article.tags,
        }
      : { ...shared, type: "website", locale: "en_US" },
    twitter: {
      card: "summary_large_image",
      title: shared.title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/* ---------- schema.org ---------- */

const PERSON_ID = absolute("/#person");

export const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: site.fullName,
  alternateName: site.author,
  url: absolute("/about"),
  sameAs: site.social.map((s) => s.url),
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": absolute("/#website"),
      url: absolute("/"),
      name: site.name,
      description: site.description,
      publisher: { "@id": PERSON_ID },
    },
    person,
  ],
};

export function breadcrumbLd(items: { label: string; href?: string }[], path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: absolute(c.href ?? path),
    })),
  };
}
