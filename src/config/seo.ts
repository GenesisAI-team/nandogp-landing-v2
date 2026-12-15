import type { LegalDocType } from "../types";
import { siteOrigin } from "./sitePaths";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SEOData {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
}

const OG_IMAGE = `${siteOrigin}/Carrousel-Nando-1.webp`;

export const SEO_HOME: SEOData = {
  title: "Mudanzas en Pamplona y Navarra · NandoGP",
  description:
    "Organiza tu mudanza en Pamplona con NandoGP. Elige entre traslado de vivienda, portes y mudanzas nacionales y pide presupuesto según tus necesidades.",
  ogImage: OG_IMAGE,
};

export const SEO_AVISO_LEGAL: SEOData = {
  title: "Aviso Legal | NANDO-GP Mudanzas",
  description:
    "Aviso Legal de NANDO-GP Mudanzas. Información del titular del sitio web, condiciones de uso, propiedad intelectual y legislación aplicable a nuestros servicios de mudanzas.",
};

export const SEO_PRIVACIDAD: SEOData = {
  title: "Política de Privacidad | NANDO-GP Mudanzas",
  description:
    "Política de Privacidad de NANDO-GP Mudanzas. Conozca cómo tratamos sus datos personales al solicitar presupuestos de mudanzas y portes en Navarra y toda España.",
};

export const SEO_TERMINOS: SEOData = {
  title: "Términos y Condiciones | NANDO-GP Mudanzas",
  description:
    "Términos y Condiciones de NANDO-GP Mudanzas. Condiciones de contratación de mudanzas y portes, precios, cancelaciones y derechos del cliente.",
};

export const SEO_COOKIES: SEOData = {
  title: "Política de Cookies | NANDO-GP Mudanzas",
  description:
    "Política de Cookies de NANDO-GP Mudanzas. Información sobre el uso exclusivo de cookies técnicas necesarias en nuestro sitio web de mudanzas y portes.",
};

export const LEGAL_SEO = {
  "aviso-legal": SEO_AVISO_LEGAL,
  privacidad: SEO_PRIVACIDAD,
  terminos: SEO_TERMINOS,
  cookies: SEO_COOKIES,
} satisfies Record<NonNullable<LegalDocType>, SEOData>;
