import type { SEOData } from "./seo";
import type { LocalityPath, NationalRoutePath, ServicePath } from "./sitePaths";

interface CommercialPage {
  title: string;
  seo: SEOData;
  summary: string;
  image: { src: `/${string}`; alt: string };
}

export type ServicePage = Omit<CommercialPage, "image"> & {
  path: ServicePath;
  intro: string;
  whatsappLabel?: string;
  image?: CommercialPage["image"] & { width: number; height: number };
} & (
    | { detail: string; quoteItems?: never }
    | { detail?: never; quoteItems: readonly string[] }
  );

export interface LocalityPage extends CommercialPage {
  path: LocalityPath;
  locality: string;
}

export interface NationalRoutePage extends CommercialPage {
  path: NationalRoutePath;
  origin: "Pamplona";
  destination: string;
}
