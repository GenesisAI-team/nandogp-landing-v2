import { expect, test } from "@playwright/test";
import { nationalRouteMatrix } from "../fixtures/national-route-matrix";

const origin = "https://www.transportesnandogp.com";
const hub = "/servicios/mudanzas-nacionales/";

test.use({ javaScriptEnabled: false });
test.beforeEach(async ({ context }) => {
  await context.route("**/*", (route) =>
    new URL(route.request().url()).origin === "http://127.0.0.1:4176"
      ? route.continue()
      : route.abort(),
  );
});

test("links to the fifteen approved routes from the existing hub without JavaScript", async ({
  page,
}) => {
  expect((await page.goto(hub))?.status()).toBe(200);
  const links = page
    .getByRole("navigation", { name: "Destinos desde Pamplona" })
    .getByRole("link");
  await expect(links).toHaveCount(15);
  expect(
    await links.evaluateAll((anchors) =>
      anchors.map((anchor) => anchor.getAttribute("href")),
    ),
  ).toEqual(nationalRouteMatrix.map(({ path }) => path));
  await links.first().click();
  await expect(page).toHaveURL(nationalRouteMatrix[0].path);
  await page.getByRole("link", { name: "Ver destinos desde Pamplona" }).click();
  await expect(page).toHaveURL(hub);
});

for (const entry of nationalRouteMatrix) {
  test(`renders ${entry.path} from the matrix without JavaScript`, async ({
    page,
  }) => {
    expect((await page.goto(entry.path))?.status()).toBe(200);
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
      main
        .getByRole("region", { name: "Qué indicar al pedir presupuesto" })
        .locator("p"),
    ).toHaveText(/\?$/);
    if (entry.path === "/mudanzas-nacionales/pamplona-san-sebastian/") {
      await expect(main).toContainText("Donostia");
    }
    await expect(
      main.getByRole("link", { name: "Ver destinos desde Pamplona" }),
    ).toHaveAttribute("href", hub);
    await expect(
      main.getByRole("link", { name: "Solicitar presupuesto" }),
    ).toHaveAttribute("href", "/contacto/");
    await expect(
      main.getByRole("link", { name: "Escribir por WhatsApp" }),
    ).toHaveAttribute("href", "https://wa.me/34605474930");
    await expect(
      main.getByRole("link", { name: "Llamar al 605 47 49 30" }),
    ).toHaveAttribute("href", "tel:+34605474930");
  });
}

test("includes exactly the national route canonicals in the sitemap", async ({
  request,
}) => {
  const response = await request.get("/sitemap-0.xml");
  expect(response.status()).toBe(200);
  const sitemap = await response.text();
  const entries = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    ([, url]) => url,
  );
  expect(
    entries
      .filter((url) => url.startsWith(origin + "/mudanzas-nacionales/"))
      .sort(),
  ).toEqual(nationalRouteMatrix.map(({ path }) => origin + path).sort());
});
