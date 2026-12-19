import {
  publishedCommercialPaths,
  type CommercialPath,
} from "../../src/config/sitePaths.ts";

export const syntheticPaths = [
  "/sobre-nosotros/",
  "/contacto/",
  "/mudanzas-economicas/",
] as const satisfies readonly CommercialPath[];

export const fixturePaths = [...publishedCommercialPaths, ...syntheticPaths];
