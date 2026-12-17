import {
  publishedCommercialPaths,
  type CommercialPath,
} from "../../src/config/sitePaths.ts";

export const syntheticPaths = [
  "/mudanzas/",
  "/mudanzas/burlada/",
  "/mudanzas-nacionales/pamplona-vitoria-gasteiz/",
  "/sobre-nosotros/",
  "/contacto/",
  "/mudanzas-economicas/",
] as const satisfies readonly CommercialPath[];

export const fixturePaths = [...publishedCommercialPaths, ...syntheticPaths];
