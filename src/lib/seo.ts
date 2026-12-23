import type { Metadata } from "next";
import { ARTICLES, EMAIL, PACKS, SOCIALS, type PackKind } from "./site";

export const SITE_URL = "https://shallavar.com";
const NAME = "Shallavar Technologies";
const ORG = `${SITE_URL}/#organization`;

type Page = { title: string; description: string; path: string; keywords?: string[]; published?: string };

/** Title, description, canonical link and share card for one page. Keep titles near 60 characters and descriptions near 155. */
export function pageMeta({ title, description, path, keywords, published }: Page): Metadata {
  const url = SITE_URL + (path === "/" ? "" : path);
  const image = { url: "/og.png", width: 1200, height: 630, alt: "Shallavar: websites and mobile apps, made in Bangalore" };
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      ...(published ? { type: "article" as const, publishedTime: published, authors: [NAME] } : { type: "website" as const }),
      locale: "en_IN",
      siteName: NAME,
      title,
      description,
      url,
      images: [image],
    },
    twitter: { card: "summary_large_image", site: "@shallavar", creator: "@shallavar", title, description, images: [image.url] },
  };
}

export const articleMeta = (slug: string): Metadata => {
  const a = ARTICLES.find((x) => x.slug === slug)!;
  return pageMeta({ title: a.title, description: a.excerpt, path: `/insights/${slug}`, keywords: [a.category, "Bangalore"], published: a.date });
};

/* ---------- Structured data ---------- */

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ORG,
      name: NAME,
      alternateName: "Shallavar",
      url: SITE_URL,
      logo: `${SITE_URL}/logo-full.png`,
      image: `${SITE_URL}/og.png`,
      description: "Websites, mobile apps, UI/UX design, cloud hosting and support for businesses in Bangalore and across India.",
      telephone: "+919482137212",
      email: EMAIL,
      foundingDate: "2024",
      priceRange: "₹19,999 to ₹3,49,999+",
      address: {
        "@type": "PostalAddress",
        streetAddress: "#180/1, Somanahalli Gate, Kanakapura Main Road",
        addressLocality: "Bangalore",
        addressRegion: "Karnataka",
        postalCode: "560082",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Bangalore" },
        { "@type": "Country", name: "India" },
      ],
      knowsLanguage: ["en", "hi", "kn"],
      sameAs: SOCIALS.map((s) => s.href),
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: NAME, inLanguage: "en-IN", publisher: { "@id": ORG } },
  ],
};

export const breadcrumbSchema = (trail: [name: string, path: string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Home", ""] as const, ...trail].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: SITE_URL + path,
  })),
});

export const faqSchema = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

/** A service, with its packages as priced offers when it has them. */
export const serviceSchema = (name: string, description: string, path: string, kind?: PackKind) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description,
  serviceType: name,
  url: SITE_URL + path,
  provider: { "@id": ORG },
  areaServed: { "@type": "Country", name: "India" },
  ...(kind && {
    offers: PACKS[kind].map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: p.best,
      url: SITE_URL + path,
      priceSpecification: { "@type": "PriceSpecification", priceCurrency: "INR", ...(p.from ? { minPrice: p.price } : { price: p.price }) },
    })),
  }),
});
