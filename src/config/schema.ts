/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SERVICES_DATA, FAQ_DATA } from "../data";
import { canonicalUrl, siteOrigin, type LegalPath } from "./sitePaths";

// ─── WebSite ───────────────────────────────────────────
export const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "NANDO-GP Mudanzas",
  url: siteOrigin,
  description: "Mudanzas en Pamplona y Navarra, portes y mudanzas nacionales.",
  inLanguage: "es",
};

// ─── MovingCompany (LocalBusiness) ────────────────────
export const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  name: "NANDO-GP Mudanzas",
  url: siteOrigin,
  telephone: "+34605474930",
  email: "nandogp.info@gmail.com",
  description:
    "Mudanzas locales y nacionales, portes, montaje de muebles y vaciado de locales.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "C/ Mayor 15, 1.5",
    addressLocality: "Burlada",
    addressRegion: "Navarra",
    postalCode: "31600",
    addressCountry: "ES",
  },
  areaServed: [
    { "@type": "City", name: "Pamplona" },
    { "@type": "State", name: "Navarra" },
    { "@type": "Country", name: "ES" },
  ],
};

// ─── Service (x5) ─────────────────────────────────────
export const SERVICES_SCHEMA = SERVICES_DATA.map((service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.title,
  description: service.description,
  provider: {
    "@type": "MovingCompany",
    name: "NANDO-GP Mudanzas",
    areaServed: "España",
  },
  areaServed: { "@type": "Country", name: "ES" },
}));

// ─── FAQPage ──────────────────────────────────────────
export const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_DATA.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

// ─── Combined homepage schemas ────────────────────────
export const HOMEPAGE_SCHEMA = [
  WEBSITE_SCHEMA,
  LOCAL_BUSINESS_SCHEMA,
  ...SERVICES_SCHEMA,
  FAQ_SCHEMA,
];

// ─── BreadcrumbList (legal pages) ─────────────────────
export function getBreadcrumbSchema(path: LegalPath, label: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: canonicalUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: label,
        item: canonicalUrl(path),
      },
    ],
  };
}
