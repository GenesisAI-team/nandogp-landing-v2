import { localityIndex } from "./localityPages.ts";
import {
  homeMovesPath,
  nationalHubPath,
  smallMovesPath,
} from "./servicePages.ts";
import {
  aboutPath,
  contactPath,
  economicMovesPath,
  serviceIndexPath,
  type CommercialPath,
} from "./sitePaths.ts";

type Dimensions = readonly [width: number, height: number];
type FocalPoint = readonly [x: number, y: number];
type CropRatio = "16:9" | "4:3";

interface WebVariant {
  pixels: Dimensions;
  maxBytes: number;
}

interface ImageProfile {
  ratio: CropRatio;
  minMasterPixels: Dimensions;
  webFormat: "webp";
  variants: readonly WebVariant[];
  crop: { desktop: CropRatio; mobile: CropRatio; defaultFocal: FocalPoint };
}

export const visualAssetDirectory = "visual-assets";

export const imageProfiles = {
  hero: {
    ratio: "16:9",
    minMasterPixels: [2880, 1620],
    webFormat: "webp",
    variants: [
      { pixels: [640, 360], maxBytes: 90000 },
      { pixels: [960, 540], maxBytes: 140000 },
      { pixels: [1440, 810], maxBytes: 210000 },
      { pixels: [1920, 1080], maxBytes: 300000 },
    ],
    crop: { desktop: "16:9", mobile: "4:3", defaultFocal: [0.5, 0.5] },
  },
  detail: {
    ratio: "4:3",
    minMasterPixels: [1920, 1440],
    webFormat: "webp",
    variants: [
      { pixels: [480, 360], maxBytes: 55000 },
      { pixels: [800, 600], maxBytes: 100000 },
      { pixels: [1200, 900], maxBytes: 160000 },
    ],
    crop: { desktop: "4:3", mobile: "4:3", defaultFocal: [0.5, 0.5] },
  },
  card: {
    ratio: "4:3",
    minMasterPixels: [1600, 1200],
    webFormat: "webp",
    variants: [
      { pixels: [320, 240], maxBytes: 35000 },
      { pixels: [640, 480], maxBytes: 70000 },
      { pixels: [960, 720], maxBytes: 110000 },
    ],
    crop: { desktop: "4:3", mobile: "4:3", defaultFocal: [0.5, 0.5] },
  },
} as const satisfies Record<string, ImageProfile>;

interface DeliveredAsset {
  source: {
    author: string;
    reference: string;
    usageRights: string;
    geographicReference?: string;
  };
  approvalReference: string;
  master: { filename: string; pixels: Dimensions; bytes: number };
  exports: readonly { filename: string; pixels: Dimensions; bytes: number }[];
  classification: "real" | "ilustrativa";
  focal: FocalPoint;
  alt: string;
}

type Delivery =
  | typeof pendingDelivery
  | (DeliveredAsset & { status: "aprobado" | "integrado" });

export interface PlannedOriginal {
  slug: string;
  canonicalPath: CommercialPath;
  fileStem: string;
  primary: {
    path: CommercialPath;
    slot:
      | "hero"
      | "detail"
      | "card"
      | "volumen"
      | "inventario"
      | "equipo"
      | "vehiculo";
    profile: keyof typeof imageProfiles;
  };
  brief: string;
  altDraft: string;
  delivery?: Delivery;
}

// Una fila sin delivery usa estos valores. Los presupuestos viven en el perfil.
export const pendingDelivery = {
  status: "pendiente",
  source: null,
  classification: null,
  focal: null,
  alt: null,
} as const;

// Requisitos editoriales del encargo, independientes de la clasificación real de la entrega.
export const authenticityRequirements = {
  S: "Foto autorizada o escena ilustrativa identificada, sin atribuir trabajos ni medios sin confirmar.",
  L: "Foto geográfica verificable preferida. Recreación fiel y rotulada como ilustrativa si se aprueba.",
  N: "Foto geográfica verificable preferida. Recreación o montaje con vehículo rotulado como ilustrativo.",
  E: "Foto autorizada o escena ilustrativa identificada, sin inferir precio ni ahorro garantizado.",
  F: "Fotografía auténtica de NandoGP con permisos, sin recreación.",
} as const;

const originals = {
  "S01-hero": {
    slug: "portes-y-pequenas-mudanzas",
    canonicalPath: smallMovesPath,
    fileStem: "S01-hero-portes-y-pequenas-mudanzas",
    primary: { path: smallMovesPath, slot: "hero", profile: "hero" },
    brief: "Descarga de un sofá protegido junto a un vehículo de referencia.",
    altDraft: "Descarga de un sofá protegido",
  },
  "S01-detail": {
    slug: "portes-y-pequenas-mudanzas",
    canonicalPath: smallMovesPath,
    fileStem: "S01-detail-portes-y-pequenas-mudanzas",
    primary: { path: smallMovesPath, slot: "detail", profile: "detail" },
    brief: "Mueble o electrodoméstico con pocos bultos preparados.",
    altDraft: "Mueble y bultos preparados para un porte",
  },
  "S02-hero": {
    slug: "mudanzas-particulares",
    canonicalPath: homeMovesPath,
    fileStem: "S02-hero-mudanzas-particulares",
    primary: { path: homeMovesPath, slot: "hero", profile: "hero" },
    brief: "Preparación del traslado en el interior de una vivienda.",
    altDraft: "Preparación de una mudanza en una vivienda",
  },
  "S02-detail": {
    slug: "mudanzas-particulares",
    canonicalPath: homeMovesPath,
    fileStem: "S02-detail-mudanzas-particulares",
    primary: { path: homeMovesPath, slot: "detail", profile: "detail" },
    brief: "Mobiliario y cajas organizados por habitaciones.",
    altDraft: "Mobiliario y cajas organizados para el traslado",
  },
  "S03-hero": {
    slug: "mudanzas-nacionales",
    canonicalPath: nationalHubPath,
    fileStem: "S03-hero-mudanzas-nacionales",
    primary: { path: nationalHubPath, slot: "hero", profile: "hero" },
    brief:
      "Vehículo rotulado en carretera basado en una referencia autorizada.",
    altDraft: "Vehículo de mudanzas en carretera",
  },
  "S03-detail": {
    slug: "mudanzas-nacionales",
    canonicalPath: nationalHubPath,
    fileStem: "S03-detail-mudanzas-nacionales",
    primary: { path: nationalHubPath, slot: "detail", profile: "detail" },
    brief: "Carga de larga distancia protegida y asegurada.",
    altDraft: "Carga protegida y asegurada en el vehículo",
  },
  "S04-hero": {
    slug: "mudanzas-especiales",
    canonicalPath: "/servicios/mudanzas-especiales/",
    fileStem: "S04-hero-mudanzas-especiales",
    primary: {
      path: "/servicios/mudanzas-especiales/",
      slot: "hero",
      profile: "hero",
    },
    brief: "Preparación de un piano u otra pieza pesada.",
    altDraft: "Preparación de una pieza voluminosa",
  },
  "S04-detail": {
    slug: "mudanzas-especiales",
    canonicalPath: "/servicios/mudanzas-especiales/",
    fileStem: "S04-detail-mudanzas-especiales",
    primary: {
      path: "/servicios/mudanzas-especiales/",
      slot: "detail",
      profile: "detail",
    },
    brief: "Medición de acceso y protección de la pieza voluminosa.",
    altDraft: "Comprobación de las medidas de acceso",
  },
  "S05-hero": {
    slug: "mudanzas-oficinas-empresas",
    canonicalPath: "/servicios/mudanzas-oficinas-empresas/",
    fileStem: "S05-hero-mudanzas-oficinas-empresas",
    primary: {
      path: "/servicios/mudanzas-oficinas-empresas/",
      slot: "hero",
      profile: "hero",
    },
    brief: "Traslado de puestos y muebles de oficina.",
    altDraft: "Traslado de mobiliario de oficina",
  },
  "S05-detail": {
    slug: "mudanzas-oficinas-empresas",
    canonicalPath: "/servicios/mudanzas-oficinas-empresas/",
    fileStem: "S05-detail-mudanzas-oficinas-empresas",
    primary: {
      path: "/servicios/mudanzas-oficinas-empresas/",
      slot: "detail",
      profile: "detail",
    },
    brief: "Embalaje de equipos, periféricos y material.",
    altDraft: "Embalaje de material de oficina",
  },
  "S06-hero": {
    slug: "elevamuebles",
    canonicalPath: "/servicios/elevamuebles/",
    fileStem: "S06-hero-elevamuebles",
    primary: {
      path: "/servicios/elevamuebles/",
      slot: "hero",
      profile: "hero",
    },
    brief:
      "Elevamuebles frente a fachada con maniobra revisada y equipo confirmado.",
    altDraft: "Plataforma elevamuebles frente a una fachada",
  },
  "S06-detail": {
    slug: "elevamuebles",
    canonicalPath: "/servicios/elevamuebles/",
    fileStem: "S06-detail-elevamuebles",
    primary: {
      path: "/servicios/elevamuebles/",
      slot: "detail",
      profile: "detail",
    },
    brief: "Comprobación del hueco o altura y preparación del acceso.",
    altDraft: "Medición del acceso para elevar un mueble",
  },
  "S07-hero": {
    slug: "embalaje-y-montaje",
    canonicalPath: "/servicios/embalaje-y-montaje/",
    fileStem: "S07-hero-embalaje-y-montaje",
    primary: {
      path: "/servicios/embalaje-y-montaje/",
      slot: "hero",
      profile: "hero",
    },
    brief: "Protección de vajilla y objetos frágiles.",
    altDraft: "Embalaje protector de vajilla",
  },
  "S07-detail": {
    slug: "embalaje-y-montaje",
    canonicalPath: "/servicios/embalaje-y-montaje/",
    fileStem: "S07-detail-embalaje-y-montaje",
    primary: {
      path: "/servicios/embalaje-y-montaje/",
      slot: "detail",
      profile: "detail",
    },
    brief: "Desmontaje de muebles y clasificación de herrajes.",
    altDraft: "Clasificación de herrajes durante el desmontaje",
  },
  "S08-hero": {
    slug: "vaciado-pisos-locales",
    canonicalPath: "/servicios/vaciado-pisos-locales/",
    fileStem: "S08-hero-vaciado-pisos-locales",
    primary: {
      path: "/servicios/vaciado-pisos-locales/",
      slot: "hero",
      profile: "hero",
    },
    brief: "Retirada de muebles y enseres de un inmueble.",
    altDraft: "Retirada de muebles de un inmueble",
  },
  "S08-detail": {
    slug: "vaciado-pisos-locales",
    canonicalPath: "/servicios/vaciado-pisos-locales/",
    fileStem: "S08-detail-vaciado-pisos-locales",
    primary: {
      path: "/servicios/vaciado-pisos-locales/",
      slot: "detail",
      profile: "detail",
    },
    brief: "Separación de enseres que se retiran y se conservan.",
    altDraft: "Enseres separados para la retirada",
  },
  "L01-hero": {
    slug: "burlada",
    canonicalPath: "/mudanzas/burlada/",
    fileStem: "L01-hero-burlada",
    primary: { path: "/mudanzas/burlada/", slot: "hero", profile: "hero" },
    brief: "Vista amplia y reconocible de Burlada; lugar por verificar.",
    altDraft: "Vista general de Burlada",
  },
  "L01-card": {
    slug: "burlada",
    canonicalPath: "/mudanzas/burlada/",
    fileStem: "L01-card-burlada",
    primary: { path: localityIndex.path, slot: "card", profile: "card" },
    brief:
      "Segundo lugar reconocible de Burlada, distinto del hero; lugar por verificar.",
    altDraft: "Entorno urbano o paisaje de Burlada",
  },
  "L02-hero": {
    slug: "baranain",
    canonicalPath: "/mudanzas/baranain/",
    fileStem: "L02-hero-baranain",
    primary: { path: "/mudanzas/baranain/", slot: "hero", profile: "hero" },
    brief: "Vista amplia y reconocible de Barañáin; lugar por verificar.",
    altDraft: "Vista general de Barañáin",
  },
  "L02-card": {
    slug: "baranain",
    canonicalPath: "/mudanzas/baranain/",
    fileStem: "L02-card-baranain",
    primary: { path: localityIndex.path, slot: "card", profile: "card" },
    brief:
      "Segundo lugar reconocible de Barañáin, distinto del hero; lugar por verificar.",
    altDraft: "Entorno urbano o paisaje de Barañáin",
  },
  "L03-hero": {
    slug: "zizur",
    canonicalPath: "/mudanzas/zizur/",
    fileStem: "L03-hero-zizur",
    primary: { path: "/mudanzas/zizur/", slot: "hero", profile: "hero" },
    brief: "Vista amplia y reconocible de Zizur; lugar por verificar.",
    altDraft: "Vista general de Zizur",
  },
  "L03-card": {
    slug: "zizur",
    canonicalPath: "/mudanzas/zizur/",
    fileStem: "L03-card-zizur",
    primary: { path: localityIndex.path, slot: "card", profile: "card" },
    brief:
      "Segundo lugar reconocible de Zizur, distinto del hero; lugar por verificar.",
    altDraft: "Entorno urbano o paisaje de Zizur",
  },
  "L04-hero": {
    slug: "sarriguren",
    canonicalPath: "/mudanzas/sarriguren/",
    fileStem: "L04-hero-sarriguren",
    primary: { path: "/mudanzas/sarriguren/", slot: "hero", profile: "hero" },
    brief: "Vista amplia y reconocible de Sarriguren; lugar por verificar.",
    altDraft: "Vista general de Sarriguren",
  },
  "L04-card": {
    slug: "sarriguren",
    canonicalPath: "/mudanzas/sarriguren/",
    fileStem: "L04-card-sarriguren",
    primary: { path: localityIndex.path, slot: "card", profile: "card" },
    brief:
      "Segundo lugar reconocible de Sarriguren, distinto del hero; lugar por verificar.",
    altDraft: "Entorno urbano o paisaje de Sarriguren",
  },
  "L05-hero": {
    slug: "mutilva",
    canonicalPath: "/mudanzas/mutilva/",
    fileStem: "L05-hero-mutilva",
    primary: { path: "/mudanzas/mutilva/", slot: "hero", profile: "hero" },
    brief: "Vista amplia y reconocible de Mutilva; lugar por verificar.",
    altDraft: "Vista general de Mutilva",
  },
  "L05-card": {
    slug: "mutilva",
    canonicalPath: "/mudanzas/mutilva/",
    fileStem: "L05-card-mutilva",
    primary: { path: localityIndex.path, slot: "card", profile: "card" },
    brief:
      "Segundo lugar reconocible de Mutilva, distinto del hero; lugar por verificar.",
    altDraft: "Entorno urbano o paisaje de Mutilva",
  },
  "L06-hero": {
    slug: "ansoain",
    canonicalPath: "/mudanzas/ansoain/",
    fileStem: "L06-hero-ansoain",
    primary: { path: "/mudanzas/ansoain/", slot: "hero", profile: "hero" },
    brief: "Vista amplia y reconocible de Ansoáin; lugar por verificar.",
    altDraft: "Vista general de Ansoáin",
  },
  "L06-card": {
    slug: "ansoain",
    canonicalPath: "/mudanzas/ansoain/",
    fileStem: "L06-card-ansoain",
    primary: { path: localityIndex.path, slot: "card", profile: "card" },
    brief:
      "Segundo lugar reconocible de Ansoáin, distinto del hero; lugar por verificar.",
    altDraft: "Entorno urbano o paisaje de Ansoáin",
  },
  "L07-hero": {
    slug: "berriozar",
    canonicalPath: "/mudanzas/berriozar/",
    fileStem: "L07-hero-berriozar",
    primary: { path: "/mudanzas/berriozar/", slot: "hero", profile: "hero" },
    brief: "Vista amplia y reconocible de Berriozar; lugar por verificar.",
    altDraft: "Vista general de Berriozar",
  },
  "L07-card": {
    slug: "berriozar",
    canonicalPath: "/mudanzas/berriozar/",
    fileStem: "L07-card-berriozar",
    primary: { path: localityIndex.path, slot: "card", profile: "card" },
    brief:
      "Segundo lugar reconocible de Berriozar, distinto del hero; lugar por verificar.",
    altDraft: "Entorno urbano o paisaje de Berriozar",
  },
  "L08-hero": {
    slug: "villava",
    canonicalPath: "/mudanzas/villava/",
    fileStem: "L08-hero-villava",
    primary: { path: "/mudanzas/villava/", slot: "hero", profile: "hero" },
    brief: "Vista amplia y reconocible de Villava; lugar por verificar.",
    altDraft: "Vista general de Villava",
  },
  "L08-card": {
    slug: "villava",
    canonicalPath: "/mudanzas/villava/",
    fileStem: "L08-card-villava",
    primary: { path: localityIndex.path, slot: "card", profile: "card" },
    brief:
      "Segundo lugar reconocible de Villava, distinto del hero; lugar por verificar.",
    altDraft: "Entorno urbano o paisaje de Villava",
  },
  "L09-hero": {
    slug: "noain",
    canonicalPath: "/mudanzas/noain/",
    fileStem: "L09-hero-noain",
    primary: { path: "/mudanzas/noain/", slot: "hero", profile: "hero" },
    brief: "Vista amplia y reconocible de Noáin; lugar por verificar.",
    altDraft: "Vista general de Noáin",
  },
  "L09-card": {
    slug: "noain",
    canonicalPath: "/mudanzas/noain/",
    fileStem: "L09-card-noain",
    primary: { path: localityIndex.path, slot: "card", profile: "card" },
    brief:
      "Segundo lugar reconocible de Noáin, distinto del hero; lugar por verificar.",
    altDraft: "Entorno urbano o paisaje de Noáin",
  },
  "L10-hero": {
    slug: "huarte",
    canonicalPath: "/mudanzas/huarte/",
    fileStem: "L10-hero-huarte",
    primary: { path: "/mudanzas/huarte/", slot: "hero", profile: "hero" },
    brief: "Vista amplia y reconocible de Huarte; lugar por verificar.",
    altDraft: "Vista general de Huarte",
  },
  "L10-card": {
    slug: "huarte",
    canonicalPath: "/mudanzas/huarte/",
    fileStem: "L10-card-huarte",
    primary: { path: localityIndex.path, slot: "card", profile: "card" },
    brief:
      "Segundo lugar reconocible de Huarte, distinto del hero; lugar por verificar.",
    altDraft: "Entorno urbano o paisaje de Huarte",
  },
  "L11-hero": {
    slug: "beriain",
    canonicalPath: "/mudanzas/beriain/",
    fileStem: "L11-hero-beriain",
    primary: { path: "/mudanzas/beriain/", slot: "hero", profile: "hero" },
    brief: "Vista amplia y reconocible de Beriáin; lugar por verificar.",
    altDraft: "Vista general de Beriáin",
  },
  "L11-card": {
    slug: "beriain",
    canonicalPath: "/mudanzas/beriain/",
    fileStem: "L11-card-beriain",
    primary: { path: localityIndex.path, slot: "card", profile: "card" },
    brief:
      "Segundo lugar reconocible de Beriáin, distinto del hero; lugar por verificar.",
    altDraft: "Entorno urbano o paisaje de Beriáin",
  },
  "L12-hero": {
    slug: "orcoyen",
    canonicalPath: "/mudanzas/orcoyen/",
    fileStem: "L12-hero-orcoyen",
    primary: { path: "/mudanzas/orcoyen/", slot: "hero", profile: "hero" },
    brief: "Vista amplia y reconocible de Orcoyen; lugar por verificar.",
    altDraft: "Vista general de Orcoyen",
  },
  "L12-card": {
    slug: "orcoyen",
    canonicalPath: "/mudanzas/orcoyen/",
    fileStem: "L12-card-orcoyen",
    primary: { path: localityIndex.path, slot: "card", profile: "card" },
    brief:
      "Segundo lugar reconocible de Orcoyen, distinto del hero; lugar por verificar.",
    altDraft: "Entorno urbano o paisaje de Orcoyen",
  },
  "L13-hero": {
    slug: "artica",
    canonicalPath: "/mudanzas/artica/",
    fileStem: "L13-hero-artica",
    primary: { path: "/mudanzas/artica/", slot: "hero", profile: "hero" },
    brief: "Vista amplia y reconocible de Ártica; lugar por verificar.",
    altDraft: "Vista general de Ártica",
  },
  "L13-card": {
    slug: "artica",
    canonicalPath: "/mudanzas/artica/",
    fileStem: "L13-card-artica",
    primary: { path: localityIndex.path, slot: "card", profile: "card" },
    brief:
      "Segundo lugar reconocible de Ártica, distinto del hero; lugar por verificar.",
    altDraft: "Entorno urbano o paisaje de Ártica",
  },
  "L14-hero": {
    slug: "gorraiz",
    canonicalPath: "/mudanzas/gorraiz/",
    fileStem: "L14-hero-gorraiz",
    primary: { path: "/mudanzas/gorraiz/", slot: "hero", profile: "hero" },
    brief: "Vista amplia y reconocible de Gorraiz; lugar por verificar.",
    altDraft: "Vista general de Gorraiz",
  },
  "L14-card": {
    slug: "gorraiz",
    canonicalPath: "/mudanzas/gorraiz/",
    fileStem: "L14-card-gorraiz",
    primary: { path: localityIndex.path, slot: "card", profile: "card" },
    brief:
      "Segundo lugar reconocible de Gorraiz, distinto del hero; lugar por verificar.",
    altDraft: "Entorno urbano o paisaje de Gorraiz",
  },
  "L15-hero": {
    slug: "esquiroz",
    canonicalPath: "/mudanzas/esquiroz/",
    fileStem: "L15-hero-esquiroz",
    primary: { path: "/mudanzas/esquiroz/", slot: "hero", profile: "hero" },
    brief: "Vista amplia y reconocible de Esquíroz; lugar por verificar.",
    altDraft: "Vista general de Esquíroz",
  },
  "L15-card": {
    slug: "esquiroz",
    canonicalPath: "/mudanzas/esquiroz/",
    fileStem: "L15-card-esquiroz",
    primary: { path: localityIndex.path, slot: "card", profile: "card" },
    brief:
      "Segundo lugar reconocible de Esquíroz, distinto del hero; lugar por verificar.",
    altDraft: "Entorno urbano o paisaje de Esquíroz",
  },
  N01: {
    slug: "pamplona-madrid",
    canonicalPath: "/mudanzas-nacionales/pamplona-madrid/",
    fileStem: "N01-pamplona-madrid",
    primary: {
      path: "/mudanzas-nacionales/pamplona-madrid/",
      slot: "hero",
      profile: "hero",
    },
    brief: "Lugar reconocible de Madrid; referencia geográfica por verificar.",
    altDraft: "Vista de Madrid",
  },
  N02: {
    slug: "pamplona-barcelona",
    canonicalPath: "/mudanzas-nacionales/pamplona-barcelona/",
    fileStem: "N02-pamplona-barcelona",
    primary: {
      path: "/mudanzas-nacionales/pamplona-barcelona/",
      slot: "hero",
      profile: "hero",
    },
    brief:
      "Lugar reconocible de Barcelona; referencia geográfica por verificar.",
    altDraft: "Vista de Barcelona",
  },
  N03: {
    slug: "pamplona-valencia",
    canonicalPath: "/mudanzas-nacionales/pamplona-valencia/",
    fileStem: "N03-pamplona-valencia",
    primary: {
      path: "/mudanzas-nacionales/pamplona-valencia/",
      slot: "hero",
      profile: "hero",
    },
    brief:
      "Lugar reconocible de Valencia; referencia geográfica por verificar.",
    altDraft: "Vista de Valencia",
  },
  N04: {
    slug: "pamplona-sevilla",
    canonicalPath: "/mudanzas-nacionales/pamplona-sevilla/",
    fileStem: "N04-pamplona-sevilla",
    primary: {
      path: "/mudanzas-nacionales/pamplona-sevilla/",
      slot: "hero",
      profile: "hero",
    },
    brief: "Lugar reconocible de Sevilla; referencia geográfica por verificar.",
    altDraft: "Vista de Sevilla",
  },
  N05: {
    slug: "pamplona-zaragoza",
    canonicalPath: "/mudanzas-nacionales/pamplona-zaragoza/",
    fileStem: "N05-pamplona-zaragoza",
    primary: {
      path: "/mudanzas-nacionales/pamplona-zaragoza/",
      slot: "hero",
      profile: "hero",
    },
    brief:
      "Lugar reconocible de Zaragoza; referencia geográfica por verificar.",
    altDraft: "Vista de Zaragoza",
  },
  N06: {
    slug: "pamplona-malaga",
    canonicalPath: "/mudanzas-nacionales/pamplona-malaga/",
    fileStem: "N06-pamplona-malaga",
    primary: {
      path: "/mudanzas-nacionales/pamplona-malaga/",
      slot: "hero",
      profile: "hero",
    },
    brief: "Lugar reconocible de Málaga; referencia geográfica por verificar.",
    altDraft: "Vista de Málaga",
  },
  N07: {
    slug: "pamplona-bilbao",
    canonicalPath: "/mudanzas-nacionales/pamplona-bilbao/",
    fileStem: "N07-pamplona-bilbao",
    primary: {
      path: "/mudanzas-nacionales/pamplona-bilbao/",
      slot: "hero",
      profile: "hero",
    },
    brief: "Lugar reconocible de Bilbao; referencia geográfica por verificar.",
    altDraft: "Vista de Bilbao",
  },
  N08: {
    slug: "pamplona-san-sebastian",
    canonicalPath: "/mudanzas-nacionales/pamplona-san-sebastian/",
    fileStem: "N08-pamplona-san-sebastian",
    primary: {
      path: "/mudanzas-nacionales/pamplona-san-sebastian/",
      slot: "hero",
      profile: "hero",
    },
    brief:
      "Lugar reconocible de San Sebastián; referencia geográfica por verificar.",
    altDraft: "Vista de San Sebastián",
  },
  N09: {
    slug: "pamplona-vitoria-gasteiz",
    canonicalPath: "/mudanzas-nacionales/pamplona-vitoria-gasteiz/",
    fileStem: "N09-pamplona-vitoria-gasteiz",
    primary: {
      path: "/mudanzas-nacionales/pamplona-vitoria-gasteiz/",
      slot: "hero",
      profile: "hero",
    },
    brief:
      "Lugar reconocible de Vitoria-Gasteiz; referencia geográfica por verificar.",
    altDraft: "Vista de Vitoria-Gasteiz",
  },
  N10: {
    slug: "pamplona-logrono",
    canonicalPath: "/mudanzas-nacionales/pamplona-logrono/",
    fileStem: "N10-pamplona-logrono",
    primary: {
      path: "/mudanzas-nacionales/pamplona-logrono/",
      slot: "hero",
      profile: "hero",
    },
    brief: "Lugar reconocible de Logroño; referencia geográfica por verificar.",
    altDraft: "Vista de Logroño",
  },
  N11: {
    slug: "pamplona-valladolid",
    canonicalPath: "/mudanzas-nacionales/pamplona-valladolid/",
    fileStem: "N11-pamplona-valladolid",
    primary: {
      path: "/mudanzas-nacionales/pamplona-valladolid/",
      slot: "hero",
      profile: "hero",
    },
    brief:
      "Lugar reconocible de Valladolid; referencia geográfica por verificar.",
    altDraft: "Vista de Valladolid",
  },
  N12: {
    slug: "pamplona-murcia",
    canonicalPath: "/mudanzas-nacionales/pamplona-murcia/",
    fileStem: "N12-pamplona-murcia",
    primary: {
      path: "/mudanzas-nacionales/pamplona-murcia/",
      slot: "hero",
      profile: "hero",
    },
    brief: "Lugar reconocible de Murcia; referencia geográfica por verificar.",
    altDraft: "Vista de Murcia",
  },
  N13: {
    slug: "pamplona-alicante",
    canonicalPath: "/mudanzas-nacionales/pamplona-alicante/",
    fileStem: "N13-pamplona-alicante",
    primary: {
      path: "/mudanzas-nacionales/pamplona-alicante/",
      slot: "hero",
      profile: "hero",
    },
    brief:
      "Lugar reconocible de Alicante; referencia geográfica por verificar.",
    altDraft: "Vista de Alicante",
  },
  N14: {
    slug: "pamplona-burgos",
    canonicalPath: "/mudanzas-nacionales/pamplona-burgos/",
    fileStem: "N14-pamplona-burgos",
    primary: {
      path: "/mudanzas-nacionales/pamplona-burgos/",
      slot: "hero",
      profile: "hero",
    },
    brief: "Lugar reconocible de Burgos; referencia geográfica por verificar.",
    altDraft: "Vista de Burgos",
  },
  N15: {
    slug: "pamplona-santander",
    canonicalPath: "/mudanzas-nacionales/pamplona-santander/",
    fileStem: "N15-pamplona-santander",
    primary: {
      path: "/mudanzas-nacionales/pamplona-santander/",
      slot: "hero",
      profile: "hero",
    },
    brief:
      "Lugar reconocible de Santander; referencia geográfica por verificar.",
    altDraft: "Vista de Santander",
  },
  E01: {
    slug: "mudanzas-economicas",
    canonicalPath: economicMovesPath,
    fileStem: "E01-mudanzas-economicas",
    primary: { path: economicMovesPath, slot: "volumen", profile: "hero" },
    brief: "Distribución de bultos para explicar el volumen ocupado.",
    altDraft: "Bultos organizados en el espacio de carga",
  },
  E02: {
    slug: "mudanzas-economicas",
    canonicalPath: economicMovesPath,
    fileStem: "E02-mudanzas-economicas",
    primary: { path: economicMovesPath, slot: "inventario", profile: "detail" },
    brief:
      "Preparación de un inventario con cajas identificadas sin datos personales.",
    altDraft: "Inventario de mudanza junto a cajas etiquetadas",
  },
  F01: {
    slug: "sobre-nosotros",
    canonicalPath: aboutPath,
    fileStem: "F01-sobre-nosotros",
    primary: { path: aboutPath, slot: "equipo", profile: "hero" },
    brief: "Equipo real de NandoGP junto al vehículo rotulado, con permisos.",
    altDraft: "Equipo de NandoGP junto al vehículo rotulado",
  },
  F02: {
    slug: "sobre-nosotros",
    canonicalPath: aboutPath,
    fileStem: "F02-sobre-nosotros",
    primary: { path: aboutPath, slot: "vehiculo", profile: "detail" },
    brief: "Vehículo o equipamiento real de NandoGP, con referencia y permiso.",
    altDraft: "Vehículo y equipo de trabajo de NandoGP",
  },
} as const satisfies Record<string, PlannedOriginal>;

export type OriginalId = keyof typeof originals;
export const plannedOriginals: Readonly<Record<OriginalId, PlannedOriginal>> =
  originals;

interface AssetReuse {
  id: OriginalId;
  path: CommercialPath;
  slot: "card" | "equipo" | "vehiculo";
  profile: keyof typeof imageProfiles;
}

export const plannedReuses = [
  { id: "S01-hero", path: serviceIndexPath, slot: "card", profile: "card" },
  { id: "S02-hero", path: serviceIndexPath, slot: "card", profile: "card" },
  { id: "S03-hero", path: serviceIndexPath, slot: "card", profile: "card" },
  { id: "S04-hero", path: serviceIndexPath, slot: "card", profile: "card" },
  { id: "S05-hero", path: serviceIndexPath, slot: "card", profile: "card" },
  { id: "S06-hero", path: serviceIndexPath, slot: "card", profile: "card" },
  { id: "S07-hero", path: serviceIndexPath, slot: "card", profile: "card" },
  { id: "S08-hero", path: serviceIndexPath, slot: "card", profile: "card" },
  { id: "F01", path: contactPath, slot: "equipo", profile: "detail" },
  { id: "F02", path: contactPath, slot: "vehiculo", profile: "detail" },
] as const satisfies readonly AssetReuse[];

export function exportFilename(
  fileStem: string,
  profile: keyof typeof imageProfiles,
  width: number,
) {
  return `${fileStem}-${profile}-${width}w.webp`;
}

export function getVisualPlacements(deliveries = plannedOriginals) {
  return [
    ...(Object.keys(deliveries) as OriginalId[]).map((id) => ({
      id,
      ...deliveries[id].primary,
    })),
    ...plannedReuses,
  ];
}

export const visualPlacements = getVisualPlacements();

interface ExistingAsset {
  pixels: Dimensions;
  ratio: `${number}:${number}`;
  bytes: number;
  type: "escena" | "recorte" | "fondo" | "icono";
  currentUse: string;
}

// Ficheros WebP conservados. Autoría, licencia y autenticidad de las escenas sin verificar.
export const existingAssets = {
  "/Carrousel-Nando-1.webp": {
    pixels: [1024, 1024],
    ratio: "1:1",
    bytes: 87164,
    type: "escena",
    currentUse: "Home, ficha y hub nacional, imagen social compartida",
  },
  "/Carrousel-Nando-2.webp": {
    pixels: [1024, 1024],
    ratio: "1:1",
    bytes: 51924,
    type: "escena",
    currentUse: "Home y ficha de particulares",
  },
  "/Carrousel-Nando-3.webp": {
    pixels: [2048, 2048],
    ratio: "1:1",
    bytes: 97612,
    type: "escena",
    currentUse: "Home, servicio de vaciado",
  },
  "/Carrousel-Nando-4.webp": {
    pixels: [2048, 2048],
    ratio: "1:1",
    bytes: 94098,
    type: "escena",
    currentUse: "Home, servicio de muebles y electrodomésticos",
  },
  "/Carrousel-Nando-5.webp": {
    pixels: [2048, 2048],
    ratio: "1:1",
    bytes: 86482,
    type: "escena",
    currentUse: "Home y ficha de portes",
  },
  "/Furgoneta-Prod1.webp": {
    pixels: [1024, 1024],
    ratio: "1:1",
    bytes: 46436,
    type: "recorte",
    currentUse: "Carrusel de vehículos de Home",
  },
  "/Furgoneta-Prod2.webp": {
    pixels: [1024, 1024],
    ratio: "1:1",
    bytes: 43980,
    type: "recorte",
    currentUse: "Carrusel de vehículos de Home",
  },
  "/Furgoneta-Prod3.webp": {
    pixels: [1254, 1254],
    ratio: "1:1",
    bytes: 57808,
    type: "recorte",
    currentUse: "Carrusel de vehículos de Home",
  },
  "/Furgoneta-Prod4.webp": {
    pixels: [1024, 1024],
    ratio: "1:1",
    bytes: 54556,
    type: "recorte",
    currentUse: "Carrusel de vehículos de Home",
  },
  "/Furgoneta-Prod5.webp": {
    pixels: [1024, 1024],
    ratio: "1:1",
    bytes: 49084,
    type: "recorte",
    currentUse: "Carrusel de vehículos de Home",
  },
  "/Nando-bg.webp": {
    pixels: [5504, 3072],
    ratio: "43:24",
    bytes: 211000,
    type: "fondo",
    currentUse: "Fondo global y preload del layout",
  },
  "/Transition-1-No-bg.webp": {
    pixels: [1024, 1024],
    ratio: "1:1",
    bytes: 74316,
    type: "recorte",
    currentUse: "Transición de Home",
  },
  "/Transition-2-No-bg.webp": {
    pixels: [1024, 1024],
    ratio: "1:1",
    bytes: 62774,
    type: "recorte",
    currentUse: "Transición de Home",
  },
  "/Transition-3-No-bg.webp": {
    pixels: [2048, 2048],
    ratio: "1:1",
    bytes: 133952,
    type: "recorte",
    currentUse: "Transición de Home",
  },
  "/Whatsapp-button.webp": {
    pixels: [520, 520],
    ratio: "1:1",
    bytes: 12276,
    type: "icono",
    currentUse: "Botones de WhatsApp",
  },
  "/icons/g-icon.webp": {
    pixels: [50, 50],
    ratio: "1:1",
    bytes: 1698,
    type: "icono",
    currentUse: "Reseñas",
  },
  "/icons/google-icon.webp": {
    pixels: [166, 56],
    ratio: "83:28",
    bytes: 4988,
    type: "icono",
    currentUse: "Tarjeta de valoración",
  },
  "/icons/star-icon.webp": {
    pixels: [32, 32],
    ratio: "1:1",
    bytes: 776,
    type: "icono",
    currentUse: "Tarjeta de valoración",
  },
} as const satisfies Record<`/${string}.webp`, ExistingAsset>;

interface ExistingReuse {
  src: keyof typeof existingAssets;
  path: CommercialPath;
  slot: "imagen-existente" | "operativa-opcional";
  status: "integrado" | "condicionado";
}

export const existingReuses = [
  {
    src: "/Carrousel-Nando-5.webp",
    path: smallMovesPath,
    slot: "imagen-existente",
    status: "integrado",
  },
  {
    src: "/Carrousel-Nando-2.webp",
    path: homeMovesPath,
    slot: "imagen-existente",
    status: "integrado",
  },
  {
    src: "/Carrousel-Nando-1.webp",
    path: nationalHubPath,
    slot: "imagen-existente",
    status: "integrado",
  },
  {
    src: "/Carrousel-Nando-1.webp",
    path: "/mudanzas-nacionales/pamplona-madrid/",
    slot: "operativa-opcional",
    status: "condicionado",
  },
  {
    src: "/Carrousel-Nando-1.webp",
    path: "/mudanzas-nacionales/pamplona-barcelona/",
    slot: "operativa-opcional",
    status: "condicionado",
  },
  {
    src: "/Carrousel-Nando-1.webp",
    path: "/mudanzas-nacionales/pamplona-valencia/",
    slot: "operativa-opcional",
    status: "condicionado",
  },
  {
    src: "/Carrousel-Nando-1.webp",
    path: "/mudanzas-nacionales/pamplona-sevilla/",
    slot: "operativa-opcional",
    status: "condicionado",
  },
  {
    src: "/Carrousel-Nando-1.webp",
    path: "/mudanzas-nacionales/pamplona-zaragoza/",
    slot: "operativa-opcional",
    status: "condicionado",
  },
  {
    src: "/Carrousel-Nando-1.webp",
    path: "/mudanzas-nacionales/pamplona-malaga/",
    slot: "operativa-opcional",
    status: "condicionado",
  },
  {
    src: "/Carrousel-Nando-1.webp",
    path: "/mudanzas-nacionales/pamplona-bilbao/",
    slot: "operativa-opcional",
    status: "condicionado",
  },
  {
    src: "/Carrousel-Nando-1.webp",
    path: "/mudanzas-nacionales/pamplona-san-sebastian/",
    slot: "operativa-opcional",
    status: "condicionado",
  },
  {
    src: "/Carrousel-Nando-1.webp",
    path: "/mudanzas-nacionales/pamplona-vitoria-gasteiz/",
    slot: "operativa-opcional",
    status: "condicionado",
  },
  {
    src: "/Carrousel-Nando-1.webp",
    path: "/mudanzas-nacionales/pamplona-logrono/",
    slot: "operativa-opcional",
    status: "condicionado",
  },
  {
    src: "/Carrousel-Nando-1.webp",
    path: "/mudanzas-nacionales/pamplona-valladolid/",
    slot: "operativa-opcional",
    status: "condicionado",
  },
  {
    src: "/Carrousel-Nando-1.webp",
    path: "/mudanzas-nacionales/pamplona-murcia/",
    slot: "operativa-opcional",
    status: "condicionado",
  },
  {
    src: "/Carrousel-Nando-1.webp",
    path: "/mudanzas-nacionales/pamplona-alicante/",
    slot: "operativa-opcional",
    status: "condicionado",
  },
  {
    src: "/Carrousel-Nando-1.webp",
    path: "/mudanzas-nacionales/pamplona-burgos/",
    slot: "operativa-opcional",
    status: "condicionado",
  },
  {
    src: "/Carrousel-Nando-1.webp",
    path: "/mudanzas-nacionales/pamplona-santander/",
    slot: "operativa-opcional",
    status: "condicionado",
  },
] as const satisfies readonly ExistingReuse[];
