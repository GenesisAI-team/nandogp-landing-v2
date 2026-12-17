import { expect, test } from "@playwright/test";

const serviceIndex = "/servicios/";
const services = [
  {
    path: "/servicios/portes-y-pequenas-mudanzas/",
    heading: "Portes y pequeñas mudanzas en Pamplona",
    title: "Portes y pequeñas mudanzas en Pamplona · NandoGP",
    detail: "medidas de las piezas",
  },
  {
    path: "/servicios/mudanzas-particulares/",
    heading: "Mudanzas de pisos y casas para particulares en Pamplona",
    title: "Mudanzas de pisos y casas en Pamplona · NandoGP",
    detail: "inventario por habitaciones",
  },
  {
    path: "/servicios/mudanzas-nacionales/",
    heading: "Mudanzas nacionales desde Pamplona",
    title: "Mudanzas nacionales desde Pamplona · NandoGP",
    detail: "municipio de destino",
  },
];

test.use({ javaScriptEnabled: false });

test.beforeEach(async ({ context }) => {
  await context.route("**/*", (route) =>
    new URL(route.request().url()).origin === "http://127.0.0.1:4176"
      ? route.continue()
      : route.abort(),
  );
});

test("serves the service index and three specific service pages without JavaScript", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Ver servicios de mudanzas" }).click();
  const main = page.getByRole("main");
  const indexTitle = "Servicios de mudanzas en Pamplona · NandoGP";
  await expect(page).toHaveURL(serviceIndex);
  await expect(page).toHaveTitle(indexTitle);
  await expect(main.getByRole("heading", { level: 1 })).toHaveText(
    "Servicios de mudanzas y transporte en Pamplona",
  );
  await expect(main.locator('a[href^="/servicios/"]')).toHaveCount(3);

  const descriptions = new Set<string | null>();
  for (const { path, title, heading, detail } of [
    { path: serviceIndex, title: indexTitle, heading: "", detail: "" },
    ...services,
  ]) {
    if (path !== serviceIndex) {
      await main.locator(`a[href="${path}"]`).click();
      await expect(main.getByRole("heading", { level: 1 })).toHaveText(heading);
      await expect(main.getByText(detail, { exact: false })).toBeVisible();
      await expect(main.getByRole("img")).toHaveAttribute("alt", /\S/);
    }
    await expect(page).toHaveURL(path);
    await expect(page).toHaveTitle(title);
    await expect(page.getByText("Empresa Certificada y Asegurada")).toHaveCount(
      0,
    );
    const canonical = `https://www.transportesnandogp.com${path}`;
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      canonical,
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      canonical,
    );
    const description = page.locator('meta[name="description"]');
    await expect(description).toHaveAttribute("content", /Pamplona/);
    descriptions.add(await description.getAttribute("content"));

    await expect(
      main.getByRole("link", { name: "Solicitar presupuesto" }),
    ).toHaveAttribute("href", "/#contacto");
    await expect(
      main.getByRole("link", { name: "Escribir por WhatsApp" }),
    ).toHaveAttribute("href", "https://wa.me/34605474930");
    await expect(
      main.getByRole("link", { name: "Llamar al 605 47 49 30" }),
    ).toHaveAttribute("href", "tel:+34605474930");
    await expect(main.locator('a[href^="/mudanzas-nacionales/"]')).toHaveCount(
      0,
    );

    if (path !== serviceIndex) {
      await main.getByRole("link", { name: "Volver a servicios" }).click();
    }
  }
  expect(descriptions.size).toBe(4);

  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  expect(sitemap.match(/<loc>/g)).toHaveLength(9);
  for (const path of [
    serviceIndex,
    ...services.map((service) => service.path),
  ]) {
    expect(sitemap).toContain(
      `<loc>https://www.transportesnandogp.com${path}</loc>`,
    );
  }

  await main.getByRole("link", { name: "Solicitar presupuesto" }).click();
  await expect(page).toHaveURL("/#contacto");
  await expect(page.locator("#contacto")).toBeVisible();
});
