import type { SEOData } from "./seo";
import type { LocalityPath, NationalRoutePath, ServicePath } from "./sitePaths";

interface CommercialPage {
  title: string;
  seo: SEOData;
  summary: string;
  image: { src: `/${string}`; alt: string };
}

export interface ServicePage extends CommercialPage {
  path: ServicePath;
  intro: string;
  quoteItems: readonly string[];
  image: CommercialPage["image"] & { width: number; height: number };
}

export interface LocalityPage extends CommercialPage {
  path: LocalityPath;
  locality: string;
}

export interface NationalRoutePage extends CommercialPage {
  path: NationalRoutePath;
  origin: "Pamplona";
  destination: string;
}
