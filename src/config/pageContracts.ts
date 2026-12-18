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

export interface LocalityPage extends Pick<CommercialPage, "title" | "seo"> {
  path: LocalityPath;
  locality: string;
  preparation: { heading: string; detail: string };
  services: readonly ServicePath[];
}

export interface NationalRoutePage extends Pick<
  CommercialPage,
  "title" | "seo"
> {
  path: NationalRoutePath;
  origin: "Pamplona";
  destination: string;
  preparation: { heading: string; detail: string };
}
