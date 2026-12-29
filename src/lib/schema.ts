import { SITE_URL } from "@/data/company";

/** Small JSON-LD builders. Entities point at the sitewide graph in index.html. */
export const ORG_REF = { "@id": `${SITE_URL}/#organization` } as const;
export const BUSINESS_REF = { "@id": `${SITE_URL}/#localbusiness` } as const;

export interface Crumb { name: string; path: string }

/** Home is added automatically; pass the remaining trail in order. */
export function breadcrumbSchema(...trail: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path}`,
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}
