import type { LegalDocType } from "../types";
import { localityIndex, publishedLocalities } from "./localityPages.ts";
import { publishedNationalRoutes } from "./nationalRoutePages.ts";
import { publishedServices } from "./servicePages.ts";

export type ServicePath = `/servicios/${string}/`;
export type LocalityPath = `/mudanzas/${string}/`;
export type NationalRoutePath = `/mudanzas-nacionales/pamplona-${string}/`;

export type CommercialPath =
  | ServicePath
  | LocalityPath
  | NationalRoutePath
  | "/servicios/"
  | "/mudanzas/"
  | "/sobre-nosotros/"
  | "/contacto/"
  | "/mudanzas-economicas/";

export type LegalPath = `/${NonNullable<LegalDocType>}`;
export type SitePath = "/" | LegalPath | CommercialPath;

export const siteOrigin = "https://www.transportesnandogp.com";

export const legalPaths = {
  "aviso-legal": "/aviso-legal",
  privacidad: "/privacidad",
  terminos: "/terminos",
  cookies: "/cookies",
} as const satisfies Record<NonNullable<LegalDocType>, LegalPath>;

export const h1Paths = ["/", ...Object.values(legalPaths)] as const;

export const serviceIndexPath = "/servicios/";
export const economicMovesPath = "/mudanzas-economicas/";
export const aboutPath = "/sobre-nosotros/";
export const contactPath = "/contacto/";

// Add an approved path here in the same change that prerenders its page.
export const publishedCommercialPaths: readonly CommercialPath[] = [
  serviceIndexPath,
  economicMovesPath,
  aboutPath,
  contactPath,
  ...publishedServices.map(({ path }) => path),
  localityIndex.path,
  ...publishedLocalities.map(({ path }) => path),
  ...publishedNationalRoutes.map(({ path }) => path),
];

export function canonicalUrl(path: SitePath) {
  return siteOrigin + path;
}
