import { expect, test, type Page } from "@playwright/test";
import { nationalRouteMatrix } from "../fixtures/national-route-matrix";

const serviceIndex = "/servicios/";
const nationalHub = "/servicios/mudanzas-nacionales/";
const services = [
  {
    path: "/servicios/portes-y-pequenas-mudanzas/",
    heading: "Portes y pequeñas mudanzas en Pamplona",
    title: "Portes y pequeñas mudanzas en Pamplona · NandoGP",
    detail: "medidas de las piezas",
    image: "/Carrousel-Nando-5.webp",
  },
  {
    path: "/servicios/mudanzas-particulares/",
    heading: "Mudanzas de pisos y casas para particulares en Pamplona",
    title: "Mudanzas de pisos y casas en Pamplona · NandoGP",
    detail: "inventario por habitaciones",
    image: "/Carrousel-Nando-2.webp",
  },
  {
    path: nationalHub,
    heading: "Mudanzas nacionales desde Pamplona",
    title: "Mudanzas nacionales desde Pamplona · NandoGP",
    detail: "municipio de destino",
    image: "/Carrousel-Nando-1.webp",
  },
  {
    path: "/servicios/mudanzas-especiales/",
    heading: "Mudanzas especiales en Pamplona",
    title: "Mudanzas especiales en Pamplona · NandoGP",
    detail: "La viabilidad de cada traslado se confirma tras esa valoración.",
    whatsappLabel: "Enviar fotos y medidas de la pieza",
  },
  {
    path: "/servicios/mudanzas-oficinas-empresas/",
    heading: "Mudanzas de oficinas y empresas en Pamplona",
    title: "Mudanzas de oficinas y empresas en Pamplona · NandoGP",
    detail: "indícanos las prioridades para estudiar el calendario",
    whatsappLabel: "Solicitar un plan de traslado para mi empresa",
  },
  {
    path: "/servicios/elevamuebles/",
    heading: "Elevamuebles y montamuebles en Pamplona",
    title: "Elevamuebles y montamuebles en Pamplona · NandoGP",
    detail: "qué permisos conviene comprobar",
    whatsappLabel: "Consultar si cabe el elevamuebles",
  },
  {
    path: "/servicios/embalaje-y-montaje/",
    heading: "Embalaje, desmontaje y montaje de muebles en Pamplona",
    title: "Embalaje y montaje de muebles en Pamplona · NandoGP",
    detail: "Incluimos los materiales necesarios en el presupuesto.",
    whatsappLabel: "Pedir precio de embalaje o montaje",
  },
  {
    path: "/servicios/vaciado-pisos-locales/",
    heading: "Vaciado de pisos y locales en Pamplona",
    title: "Vaciado de pisos y locales en Pamplona · NandoGP",
    detail: "cuáles quieres conservar",
    whatsappLabel: "Enviar fotos del espacio que quiero vaciar",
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

async function expectPageMetadata(page: Page, path: string, title: string) {
  await expect(page).toHaveURL(path);
  await expect(page).toHaveTitle(title);
  const canonical = `https://www.transportesnandogp.com${path}`;
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    canonical,
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    "content",
    canonical,
  );
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /Pamplona/,
  );
}

async function expectContactLinks(page: Page, whatsappLabel: string) {
  const main = page.getByRole("main");
  await expect(
    main.getByRole("link", { name: "Solicitar presupuesto", exact: true }),
  ).toHaveAttribute("href", "/contacto/");
  await expect(main.getByRole("link", { name: whatsappLabel })).toHaveAttribute(
    "href",
    "https://wa.me/34605474930",
  );
  await expect(
    main.getByRole("link", { name: "Llamar al 605 47 49 30" }),
  ).toHaveAttribute("href", "tel:+34605474930");
}

test("links from Home to the eight services and existing contact without JavaScript", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Ver servicios de mudanzas" }).click();
  const main = page.getByRole("main");
  await expectPageMetadata(
    page,
    serviceIndex,
    "Servicios de mudanzas en Pamplona · NandoGP",
  );
  await expect(main.getByRole("heading", { level: 1 })).toHaveText(
    "Servicios de mudanzas y transporte en Pamplona",
  );
  await expect(main.locator('a[href^="/servicios/"]')).toHaveCount(8);
  await expectContactLinks(page, "Escribir por WhatsApp");

  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  expect(
    sitemap.match(/<loc>https:\/\/www\.transportesnandogp\.com\/servicios\//g),
  ).toHaveLength(9);
  for (const path of [
    serviceIndex,
    ...services.map((service) => service.path),
  ]) {
    expect(sitemap).toContain(
      `<loc>https://www.transportesnandogp.com${path}</loc>`,
    );
  }

  await main
    .getByRole("link", { name: "Solicitar presupuesto", exact: true })
    .click();
  await expect(page).toHaveURL("/contacto/");
  await expect(
    page.getByRole("heading", { name: "Pide presupuesto para tu mudanza" }),
  ).toBeVisible();
});

for (const { path, heading, title, detail, image, whatsappLabel } of services) {
  test(`renders ${path} with contact and related links without JavaScript`, async ({
    page,
  }) => {
    await page.goto(serviceIndex);
    const main = page.getByRole("main");
    const link = main.locator(`a[href="${path}"]`);
    await expect(link).toBeVisible();
    await link.click();
    await expectPageMetadata(page, path, title);
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(heading);
    await expect(main.getByText(detail, { exact: false })).toBeVisible();
    await expect(page.getByText("Empresa Certificada y Asegurada")).toHaveCount(
      0,
    );
    if (image) {
      await expect(main.getByRole("img")).toHaveAttribute("src", image);
      await expect(main.getByRole("img")).toHaveAttribute("alt", /\S/);
    }
    await expectContactLinks(page, whatsappLabel ?? "Escribir por WhatsApp");
    const related = main.getByRole("navigation", {
      name: "Otros servicios de mudanzas",
    });
    await expect(related.getByRole("link")).toHaveCount(7);
    await expect(related.locator(`a[href="${path}"]`)).toHaveCount(0);
    await expect(main.locator('a[href^="/mudanzas-nacionales/"]')).toHaveCount(
      path === nationalHub ? nationalRouteMatrix.length : 0,
    );
    await main.getByRole("link", { name: "Volver a servicios" }).click();
    await expect(page).toHaveURL(serviceIndex);
  });
}
