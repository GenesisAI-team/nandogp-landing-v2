import type { SEOData } from "./seo";

interface CommercialPage {
  title: string;
  seo: SEOData & { canonical: string };
  summary: string;
  image: { src: `/${string}`; alt: string };
}

export interface ServicePage extends CommercialPage {
  path: `/servicios/${string}/`;
}

export interface LocalityPage extends CommercialPage {
  path: `/mudanzas/${string}/`;
  locality: string;
}

export interface NationalRoutePage extends CommercialPage {
  path: `/mudanzas-nacionales/pamplona-${string}/`;
  origin: "Pamplona";
  destination: string;
}
