import { describe, expect, it } from "vitest";
import { canonicalUrl } from "../../src/config/sitePaths";
import {
  staticRoutes,
  validateBuiltPaths,
} from "../../src/infrastructure/static-routing";

import { localityMatrix } from "../fixtures/locality-matrix";
import { nationalRouteMatrix } from "../fixtures/national-route-matrix";

describe("static routing", () => {
  it("generates exact rules for published pages and their duplicate paths", () => {
    expect(staticRoutes(["/", "/privacidad", "/mudanzas/burlada/"])).toEqual([
      {
        src: "^/sitemap\\.xml$",
        status: 308,
        headers: { Location: "/sitemap-index.xml" },
      },
      { src: "^/index\\.html$", status: 308, headers: { Location: "/" } },
      { src: "^/$", dest: "/index.html" },
      {
        src: "^/privacidad\\.html$",
        status: 308,
        headers: { Location: "/privacidad" },
      },
      {
        src: "^/privacidad/$",
        status: 308,
        headers: { Location: "/privacidad" },
      },
      { src: "^/privacidad$", dest: "/privacidad.html" },
      {
        src: "^/mudanzas/burlada\\.html$",
        status: 308,
        headers: { Location: "/mudanzas/burlada/" },
      },
      {
        src: "^/mudanzas/burlada$",
        status: 308,
        headers: { Location: "/mudanzas/burlada/" },
      },
      { src: "^/mudanzas/burlada/$", dest: "/mudanzas/burlada.html" },
    ]);
  });

  it("exposes the 44 commercial routes and four legal pages in the Vercel configuration", async () => {
    const { config } = await import("../../vercel");
    expect(config.routes).toEqual([
      ...staticRoutes([
        "/",
        "/aviso-legal",
        "/privacidad",
        "/terminos",
        "/cookies",
        "/servicios/",
        "/mudanzas-economicas/",
        "/sobre-nosotros/",
        "/contacto/",
        "/servicios/portes-y-pequenas-mudanzas/",
        "/servicios/mudanzas-particulares/",
        "/servicios/mudanzas-nacionales/",
        "/servicios/mudanzas-especiales/",
        "/servicios/mudanzas-oficinas-empresas/",
        "/servicios/elevamuebles/",
        "/servicios/embalaje-y-montaje/",
        "/servicios/vaciado-pisos-locales/",
        ...localityMatrix.map(({ path }) => path),
        ...nationalRouteMatrix.map(({ path }) => path),
      ]),
      { handle: "filesystem" },
    ]);
    expect(config).not.toHaveProperty("trailingSlash");
  });

  it("builds canonical URLs without modifying the approved path", () => {
    expect(canonicalUrl("/servicios/mudanzas-nacionales/")).toBe(
      "https://www.transportesnandogp.com/servicios/mudanzas-nacionales/",
    );
    expect(canonicalUrl("/privacidad")).toBe(
      "https://www.transportesnandogp.com/privacidad",
    );
  });

  it("validates Astro's page inventory independently of order and slash format", () => {
    expect(() =>
      validateBuiltPaths(
        ["/", "/privacidad", "/mudanzas/burlada/"],
        [
          { pathname: "mudanzas/burlada/" },
          { pathname: "404" },
          { pathname: "/privacidad" },
          { pathname: "" },
        ],
      ),
    ).not.toThrow();
  });

  it("rejects both registered routes without HTML and unregistered HTML", () => {
    expect(() =>
      validateBuiltPaths(["/", "/mudanzas/burlada/"], [{ pathname: "" }]),
    ).toThrow("Configured: /, /mudanzas/burlada/. Built: .");
    expect(() =>
      validateBuiltPaths(["/"], [{ pathname: "" }, { pathname: "servicios" }]),
    ).toThrow("Configured: /. Built: , /servicios.");
  });
});
