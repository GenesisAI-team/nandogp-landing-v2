import { expect, test } from "@playwright/test";
import { localityMatrix } from "../fixtures/locality-matrix";

const origin = "https://www.transportesnandogp.com";
const [index, ...localities] = localityMatrix;

test.use({ javaScriptEnabled: false });
test.beforeEach(async ({ context }) => {
  await context.route("**/*", (route) =>
    new URL(route.request().url()).origin === "http://127.0.0.1:4176"
      ? route.continue()
      : route.abort(),
  );
});

test("links from Home to the coverage index and its 15 localities without JavaScript", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("main")
    .getByRole("link", { name: "Ver zonas de mudanzas" })
    .click();
  await expect(page).toHaveURL(index.path);
  const links = page.getByRole("main").locator('a[href^="/mudanzas/"]');
  await expect(links).toHaveCount(15);
  expect(
    await links.evaluateAll((anchors) =>
      anchors.map((anchor) => anchor.getAttribute("href")),
    ),
  ).toEqual(localities.map(({ path }) => path));
});

for (const entry of localityMatrix) {
  test(`renders ${entry.path} with matrix metadata and official contact without JavaScript`, async ({
    page,
    request,
  }) => {
    await page.goto(entry.path);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(
      entry.heading,
    );
    await expect(page).toHaveTitle(entry.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      entry.description,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      origin + entry.path,
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      origin + entry.path,
    );
    await expect(
      main.getByRole("link", { name: "Solicitar presupuesto" }),
    ).toHaveAttribute("href", "/#contacto");
    await expect(
      main.getByRole("link", { name: "Escribir por WhatsApp" }),
    ).toHaveAttribute("href", "https://wa.me/34605474930");
    await expect(
      main.getByRole("link", { name: "Llamar al 605 47 49 30" }),
    ).toHaveAttribute("href", "tel:+34605474930");
    if (entry.path !== index.path) {
      await expect(
        main.getByRole("link", { name: "Ver zonas de mudanzas" }),
      ).toHaveAttribute("href", index.path);
      const preparation = main.getByRole("region", {
        name: "Qué indicar al pedir presupuesto",
      });
      await expect(
        preparation.getByRole("heading", { level: 3 }),
      ).toBeVisible();
      await expect(preparation.locator("p")).toHaveText(/\?$/);
      const services = main
        .getByRole("navigation", { name: "Servicios para tu traslado" })
        .getByRole("link");
      await expect(services).toHaveCount(2);
      for (const service of await services.all()) {
        const path = await service.getAttribute("href");
        expect(path).toMatch(/^\/servicios\/[^/]+\/$/);
        expect((await request.get(path!)).status()).toBe(200);
      }
    }
  });
}

test("lists exactly the approved local URLs in the sitemap", async ({
  request,
}) => {
  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  const entries = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    ([, url]) => url,
  );
  expect(
    entries.filter((url) => url.startsWith(origin + index.path)).sort(),
  ).toEqual(localityMatrix.map(({ path }) => origin + path).sort());
});
