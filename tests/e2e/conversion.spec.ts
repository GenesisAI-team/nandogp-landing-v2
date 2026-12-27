import { expect, test } from "@playwright/test";
import { localityMatrix } from "../fixtures/locality-matrix";
import { nationalRouteMatrix } from "../fixtures/national-route-matrix";

const siteOrigin = "https://www.transportesnandogp.com";
const legalPaths = ["/aviso-legal", "/privacidad", "/terminos", "/cookies"];
const commercialPaths = [
  "/",
  "/servicios/",
  "/mudanzas-economicas/",
  "/sobre-nosotros/",
  "/contacto/",
  ...[
    "portes-y-pequenas-mudanzas",
    "mudanzas-particulares",
    "mudanzas-nacionales",
    "mudanzas-especiales",
    "mudanzas-oficinas-empresas",
    "elevamuebles",
    "embalaje-y-montaje",
    "vaciado-pisos-locales",
  ].map((slug) => `/servicios/${slug}/`),
  ...localityMatrix.map(({ path }) => path),
  ...nationalRouteMatrix.map(({ path }) => path),
];
const approvedPaths = new Set([...commercialPaths, ...legalPaths]);

test.beforeEach(async ({ context }) => {
  await context.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.origin === "http://127.0.0.1:4176") return route.continue();
    if (url.hostname === "www.googletagmanager.com") {
      return route.fulfill({
        contentType: "application/javascript",
        body: "window.conversions = []; window.gtag = (...args) => window.conversions.push(args);",
      });
    }
    return route.abort();
  });
});

test.describe("GEN-77 sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("conecta Home, portes, página económica y canales de presupuesto", async ({
    page,
  }) => {
    await page.goto("/");
    await page
      .locator("main")
      .getByRole("link", { name: "Mudanzas económicas" })
      .click();
    const main = page.locator("main");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(
      "Mudanzas económicas en Pamplona",
    );
    await expect(
      main.getByRole("heading", { name: "Qué influye en el coste" }),
    ).toBeVisible();
    await expect(
      main.getByRole("heading", { name: "Qué incluye el presupuesto" }),
    ).toBeVisible();
    await expect(
      main.getByRole("heading", { name: "Qué puedes preparar por tu cuenta" }),
    ).toBeVisible();
    await main
      .locator("a[href='/servicios/portes-y-pequenas-mudanzas/']")
      .click();
    await main.getByRole("link", { name: "Mudanzas económicas" }).click();
    await main
      .getByRole("link", { name: "Pedir presupuesto ajustado" })
      .click();
    await expect(page).toHaveURL("/contacto/");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(
      "Pide presupuesto para tu mudanza",
    );
    for (const href of [
      "https://wa.me/34605474930",
      "tel:+34605474930",
      "mailto:nandogp.info@gmail.com",
    ]) {
      await expect(main.locator(`a[href="${href}"]`)).toBeVisible();
    }
    await expect(main.locator("form")).toHaveCount(0);
    await expect(main.locator("a[href='/privacidad']")).toBeVisible();
    await page
      .locator("footer")
      .getByRole("link", { name: "Sobre nosotros" })
      .click();
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(
      "Conoce a Transportes NandoGP",
    );
    await expect(
      main.getByRole("link", { name: "Pedir presupuesto" }),
    ).toHaveAttribute("href", "/contacto/");
  });

  test("el sitemap y los enlaces HTML cubren exactamente 44 páginas y cuatro legales", async ({
    page,
    request,
  }) => {
    test.setTimeout(90_000);
    expect(commercialPaths).toHaveLength(44);
    expect(approvedPaths.size).toBe(48);
    const response = await request.get("/sitemap-0.xml");
    expect(response.ok()).toBeTruthy();
    const locations = Array.from(
      (await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g),
      ([, url]) => url,
    );
    expect(locations.sort()).toEqual(
      [...approvedPaths].map((path) => siteOrigin + path).sort(),
    );
    const responses = await Promise.all(
      [...approvedPaths].map(async (path) => {
        const response = await request.get(path, { maxRedirects: 0 });
        expect(response.status(), path).toBe(200);
        return { path, url: response.url(), html: await response.text() };
      }),
    );
    const pages = new Map(
      await page.evaluate((responses) => {
        const parser = new DOMParser();
        return responses.map(({ path, url, html }) => {
          const document = parser.parseFromString(html, "text/html");
          const base = new URL(url);
          return [
            path,
            {
              canonical: document
                .querySelector("link[rel=canonical]")
                ?.getAttribute("href"),
              ids: [...document.querySelectorAll("[id]")].map(
                (element) => element.id,
              ),
              urls: [...document.querySelectorAll("a[href]")]
                .map((link) => new URL(link.getAttribute("href")!, base))
                .filter((url) => url.origin === base.origin)
                .map((url) => url.pathname + url.hash),
            },
          ] as const;
        });
      }, responses),
    );
    const reachable = new Set(["/"]);
    for (const path of reachable) {
      const data = pages.get(path)!;
      expect(data.canonical, path).toBe(siteOrigin + path);
      for (const href of new Set(data.urls)) {
        const [destination, fragment] = href.split("#");
        const target = pages.get(destination);
        expect(target, `${path} → ${href}`).toBeDefined();
        if (fragment) {
          expect(target?.ids, `${path} → ${href}`).toContain(
            decodeURIComponent(fragment),
          );
        }
        reachable.add(destination);
      }
    }
    expect([...reachable].sort()).toEqual([...approvedPaths].sort());
    await page.goto("/");
    const destinations = page
      .locator("footer")
      .getByRole("navigation", { name: "Rutas nacionales desde Pamplona" });
    await expect(destinations.getByRole("link")).toHaveCount(15);
  });
});

test("el menú adaptable lleva a contacto y mide un evento por clic", async ({
  page,
}, testInfo) => {
  await page.goto("/mudanzas-economicas/");
  await expect(page.locator("astro-island[client=load][ssr]")).toHaveCount(0);
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Abrir menú" }).click();
    await page
      .locator(".mobile-menu-overlay")
      .getByRole("link", { name: "Contacto" })
      .click();
  } else {
    await page
      .locator("header")
      .getByRole("link", { name: "Contacto" })
      .click();
  }
  await expect(page).toHaveURL("/contacto/");
  await expect(page.locator("script[src*='googletagmanager.com']")).toHaveCount(
    1,
  );
  await page.waitForFunction(() => "conversions" in window);
  const conversions = () =>
    page.evaluate(() => Reflect.get(window, "conversions"));
  expect(await conversions()).toEqual([]);
  await page.evaluate(() => {
    document.addEventListener("click", (event) => event.preventDefault());
  });
  const main = page.locator("main");
  await main.getByRole("link", { name: /WhatsApp/ }).click();
  await main.getByRole("link", { name: /Llamar/ }).click();
  expect(await conversions()).toEqual([
    ["event", "conversion", { send_to: "AW-TEST/whatsapp" }],
    ["event", "conversion", { send_to: "AW-TEST/phone" }],
  ]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    await page.evaluate(() => innerWidth),
  );
});
