import { contact, site, social } from "@blsa/config";
import type { Metadata } from "next";

function normalizeOrigin(raw: string): string | null {
  const trimmed = raw.trim().replace(/\/$/, "");
  try {
    return new URL(trimmed.includes("://") ? trimmed : `https://${trimmed}`).origin;
  } catch {
    return null;
  }
}

/** Canonical public site origin for metadata, sitemap, and JSON-LD. */
export function resolveSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  if (fromEnv) {
    const parsed = normalizeOrigin(fromEnv);
    if (parsed) return parsed;
  }
  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) return `https://${vercel.replace(/\/$/, "")}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

type MetaInput = {
  title: string;
  description: string;
  path: string;
  image?: { src: string; alt: string; width?: number; height?: number } | null;
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
};

export function pageMetadata({ title, description, path, image, type = "website", publishedTime, noIndex }: MetaInput): Metadata {
  const images = image ? [{ url: image.src, alt: image.alt, width: image.width, height: image.height }] : undefined;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title,
      description,
      url: path,
      siteName: site.name,
      locale: site.locale,
      images,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: images ? "summary_large_image" : "summary", title, description, images: images?.map((i) => i.url) },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

export function organizationJsonLd() {
  const a = contact.association;
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: site.name,
    alternateName: site.shortName,
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    foundingDate: String(site.founded.association),
    description: site.description,
    taxID: a.taxId,
    email: a.email,
    telephone: a.phone,
    address: { "@type": "PostalAddress", streetAddress: a.street, addressLocality: a.city, addressRegion: a.region, postalCode: a.postalCode, addressCountry: "US" },
    sameAs: social.map((s) => s.href),
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

type ArticleJsonLdInput = {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  datePublished?: string;
  author?: string | null;
  section?: string;
};

export function articleJsonLd({ title, description, path, image, datePublished, author, section }: ArticleJsonLdInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${siteUrl}${path}`,
    isPartOf: { "@type": "PublicationIssue", name: "BLSA Bulletin" },
    publisher: { "@id": `${siteUrl}/#organization` },
    ...(image ? { image: image.startsWith("http") ? image : `${siteUrl}${image}` } : {}),
    ...(datePublished ? { datePublished } : {}),
    ...(author ? { author: { "@type": "Person", name: author } } : {}),
    ...(section ? { articleSection: section } : {}),
  };
}
