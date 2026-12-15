import { expect, test } from "@playwright/test";
import vercel from "../../vercel.json" with { type: "json" };

const legalPages = {
  "/aviso-legal": "Aviso Legal",
  "/privacidad": "Política de Privacidad",
  "/terminos": "Términos y Condiciones del Servicio",
  "/cookies": "Política de Cookies",
};

test.beforeEach(async ({ context }) => {
  await context.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.origin === "http://127.0.0.1:4176") return route.continue();
    if (url.hostname === "www.googletagmanager.com") {
      return route.fulfill({
        contentType: "application/javascript",
        body: "window.testConversions = []; window.gtag = (...args) => window.testConversions.push(args);",
      });
    }
    return route.abort();
  });
});

test.describe("HTML without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("renders Home, four legal pages and a real 404 with correct links and metadata", async ({
    page,
    request,
  }) => {
    expect((await page.goto("/"))?.status()).toBe(200);
    await expect(page).toHaveTitle("Mudanzas en Pamplona y Navarra · NandoGP");
    await expect(page.locator("h1")).toHaveText(
      "Mudanzas en Pamplona y Navarra",
    );
    await expect(page.locator("meta[name=description]")).toHaveAttribute(
      "content",
      "Organiza tu mudanza en Pamplona con NandoGP. Elige entre traslado de vivienda, portes y mudanzas nacionales y pide presupuesto según tus necesidades.",
    );
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
      "href",
      "https://www.transportesnandogp.com/",
    );
    await expect(page.locator("#inicio h1")).toBeVisible();
    await expect(page.locator(".hero-van-floating img")).toBeVisible();
    await expect(page.locator("#hero-whatsapp-btn")).toHaveAttribute(
      "href",
      /^https:\/\/wa\.me\/34605474930\?text=/,
    );
    await expect(
      page.locator("a[href='tel:+34605474930']").first(),
    ).toBeAttached();
    await expect(page.locator("noscript details").first()).toBeVisible();
    expect(
      await page
        .locator('a[href^="#"]')
        .evaluateAll((links) =>
          links
            .map((link) => link.getAttribute("href")!.slice(1))
            .filter((id) => !document.getElementById(id)),
        ),
    ).toEqual([]);
    const schemas = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    expect(schemas.map((schema) => JSON.parse(schema)["@type"])).toContain(
      "MovingCompany",
    );
    expect(schemas.join()).not.toMatch(/guardamuebles/i);

    for (const [path, heading] of Object.entries(legalPages)) {
      await expect(page.locator(`footer a[href="${path}"]`)).toBeVisible();
      expect((await page.goto(path))?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveText(heading);
      await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
        "href",
        `https://www.transportesnandogp.com${path}`,
      );
      await expect(page.locator("meta[name=description]")).toHaveAttribute(
        "content",
        /NANDO-GP/,
      );
      await expect(page.locator("main a[href='/']").first()).toBeVisible();
      await expect(page.locator("footer a[href='/#servicios']")).toBeVisible();
      expect(
        (await request.get(`${path}/`, { maxRedirects: 0 })).status(),
      ).toBe(404);
      await page.goto("/");
    }

    expect((await page.goto("/servicios/mudanzas-nacionales"))?.status()).toBe(
      404,
    );
    await expect(page.locator("h1")).toHaveText("Página no encontrada");
    await expect(page.locator("meta[name=robots]")).toHaveAttribute(
      "content",
      "noindex",
    );
    expect(vercel.trailingSlash).toBe(false);
    const sitemap = await (await request.get("/sitemap-0.xml")).text();
    expect(sitemap.match(/<loc>/g)).toHaveLength(5);
    for (const path of ["/", ...Object.keys(legalPages)]) {
      expect(sitemap).toContain(
        `<loc>https://www.transportesnandogp.com${path}</loc>`,
      );
    }
  });
});

test("retains carousel, service and FAQ behavior within the viewport", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" && /hydration|hydrated/.test(message.text()))
      errors.push(message.text());
  });
  await page.goto("/");
  await expect(page.locator("astro-island[client=load][ssr]")).toHaveCount(0);
  const slide = page.locator(".hero-van-floating img");
  const initial = await slide.getAttribute("src");
  await page.locator("#inicio button[title]").nth(1).click();
  await expect(slide).not.toHaveAttribute("src", initial!);
  await expect(page.locator("#inicio button[aria-current=true]")).toHaveCount(
    1,
  );

  await page.locator("#servicios h2").scrollIntoViewIfNeeded();
  await expect(
    page
      .locator("astro-island[ssr]")
      .filter({ has: page.locator("#servicios") }),
  ).toHaveCount(0);
  if (testInfo.project.name === "mobile") {
    const menu = page.getByRole("button", { name: "Abrir menú" });
    await menu.click();
    await page.locator(".mobile-menu-overlay a[href='#servicios']").click();
    await expect(page.locator(".mobile-menu-overlay")).toHaveCount(0);
    const firstService = page.locator("[id^=mobile-service-expand-]").first();
    const secondService = page.locator("[id^=mobile-service-expand-]").nth(1);
    await firstService.click();
    await expect(firstService).toHaveAttribute("aria-expanded", "true");
    await secondService.click();
    await expect(firstService).toHaveAttribute("aria-expanded", "false");
    await expect(secondService).toHaveAttribute("aria-expanded", "true");
  } else {
    const tab = page.locator("[id^=service-tab-btn-]").nth(1);
    await tab.click();
    await expect(tab).toHaveAttribute("aria-pressed", "true");
  }

  await page.locator("#faq h2").scrollIntoViewIfNeeded();
  await expect(
    page.locator("astro-island[ssr]").filter({ has: page.locator("#faq") }),
  ).toHaveCount(0);
  const firstFaq = page.locator("[id^=faq-accordion-toggle-]").first();
  await firstFaq.click();
  await expect(firstFaq).toHaveAttribute("aria-expanded", "true");
  await firstFaq.click();
  await expect(firstFaq).toHaveAttribute("aria-expanded", "false");
  await page.locator("#faq-cat-filter-precios").click();
  await expect(firstFaq).toBeVisible();
  const widths = await page.evaluate(() => [
    document.documentElement.scrollWidth,
    innerWidth,
  ]);
  expect(widths[0]).toBe(widths[1]);
  expect(errors).toEqual([]);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await testInfo.attach("Home", {
    body: await page.screenshot(),
    contentType: "image/png",
  });
});

test("records one simulated Google Ads conversion per contact click", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("script[src*='googletagmanager.com']")).toHaveCount(
    1,
  );
  await page.waitForFunction(() => "testConversions" in window);
  await page.evaluate(() => {
    document.addEventListener("click", (event) => {
      if (
        event.target instanceof Element &&
        event.target.closest("a[data-contact]")
      )
        event.preventDefault();
    });
  });
  await page.locator("#hero-whatsapp-btn").click();
  await page.locator("#inicio a[data-contact=phone]").click();
  expect(
    await page.evaluate(() => Reflect.get(window, "testConversions")),
  ).toEqual([
    ["event", "conversion", { send_to: "AW-TEST/whatsapp" }],
    ["event", "conversion", { send_to: "AW-TEST/phone" }],
  ]);
});
