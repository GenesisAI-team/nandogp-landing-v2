import type { CommercialPath } from "../../src/config/sitePaths";

export const fixturePaths = [
  "/servicios/",
  "/servicios/portes-y-pequenas-mudanzas/",
  "/servicios/mudanzas-nacionales/",
  "/mudanzas/",
  "/mudanzas/burlada/",
  "/mudanzas-nacionales/pamplona-vitoria-gasteiz/",
  "/sobre-nosotros/",
  "/contacto/",
  "/mudanzas-economicas/",
] as const satisfies readonly CommercialPath[];
