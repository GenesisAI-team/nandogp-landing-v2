import { expect, test } from "@playwright/test";
import { fixturePaths, syntheticPaths } from "../fixtures/canonical-paths";

const origin = "http://127.0.0.1:4178";
const canonicalOrigin = "https://www.transportesnandogp.com";
test("real and synthetic commercial routes serve only the matrix canonical", async ({
  request,
}) => {
  const sitemap = await (await request.get(`${origin}/sitemap-0.xml`)).text();

  expect(sitemap.match(/<loc>/g)).toHaveLength(5 + fixturePaths.length);
  for (const path of fixturePaths) {
    const canonical = await request.get(origin + path, { maxRedirects: 0 });
    expect(canonical.status(), path).toBe(200);
    const html = await canonical.text();
    expect(html).toContain(`rel="canonical" href="${canonicalOrigin}${path}"`);
    if (syntheticPaths.some((fixture) => fixture === path)) {
      expect(html).toContain(`id="fixture-link" href="${path}"`);
    }
    expect(html).toContain('name="robots" content="noindex"');
    expect(sitemap).toContain(`<loc>${canonicalOrigin}${path}</loc>`);
    expect(sitemap).not.toContain(
      `<loc>${canonicalOrigin}${path.slice(0, -1)}</loc>`,
    );

    const stem = path.slice(0, -1);
    for (const alias of [stem, `${stem}.html`]) {
      const variant = await request.get(origin + alias + "?source=fixture", {
        maxRedirects: 0,
      });
      expect(variant.status(), alias).toBe(308);
      expect(variant.headers().location).toBe(path + "?source=fixture");
    }
  }
});

test("retains the H1 URLs and returns 404 for unpublished routes", async ({
  request,
}) => {
  const home = await request.get(origin + "/", { maxRedirects: 0 });
  expect(home.status()).toBe(200);
  expect(await home.text()).toContain(
    `rel="canonical" href="${canonicalOrigin}/"`,
  );

  for (const path of ["/aviso-legal", "/privacidad", "/terminos", "/cookies"]) {
    const page = await request.get(origin + path, { maxRedirects: 0 });
    expect(page.status(), path).toBe(200);
    expect(await page.text()).toContain(
      `rel="canonical" href="${canonicalOrigin}${path}"`,
    );
    const variant = await request.get(origin + path + "/", { maxRedirects: 0 });
    expect(variant.status(), path).toBe(308);
    expect(variant.headers().location).toBe(path);
  }

  for (const path of [
    "/servicios/mudanzas-especiales",
    "/servicios/mudanzas-oficinas-empresas",
    "/servicios/elevamuebles",
    "/servicios/embalaje-y-montaje",
    "/servicios/vaciado-pisos-locales",
    "/mudanzas/baranain",
    "/mudanzas-nacionales/pamplona-madrid",
    "/servicios/guardamuebles",
    "/ruta-inexistente",
  ]) {
    for (const variant of [path, path + "/"]) {
      expect(
        (await request.get(origin + variant, { maxRedirects: 0 })).status(),
        variant,
      ).toBe(404);
    }
  }
  const oldSitemap = await request.get(origin + "/sitemap.xml", {
    maxRedirects: 0,
  });
  expect(oldSitemap.status()).toBe(308);
  expect(oldSitemap.headers().location).toBe("/sitemap-index.xml");
  const robots = await request.get(origin + "/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain(
    `Sitemap: ${canonicalOrigin}/sitemap-index.xml`,
  );
});
