import { expect, test } from "@playwright/test";
import { localityIndex } from "../../src/config/localityPages";
import { nationalHubPath, smallMovesPath } from "../../src/config/servicePages";
import {
  aboutPath,
  contactPath,
  economicMovesPath,
  serviceIndexPath,
} from "../../src/config/sitePaths";
import {
  exportFilename,
  imageProfiles,
  plannedOriginals,
  visualPlacements,
} from "../../src/config/visualAssetManifest";

import { inspectVisualAssets } from "../../src/infrastructure/visualAssetPipeline";

const preview = "http://127.0.0.1:4178";
const samples = [
  ["servicio", smallMovesPath],
  ["hub-nacional", nationalHubPath],
  ["indice-servicios", serviceIndexPath],
  ["localidad", "/mudanzas/burlada/"],
  ["indice-localidades", localityIndex.path],
  ["trayecto", "/mudanzas-nacionales/pamplona-madrid/"],
  ["economicas", economicMovesPath],
  ["empresa", aboutPath],
  ["contacto", contactPath],
] as const;

test.use({ javaScriptEnabled: false });

test("Preview renders each manifest placement according to its delivery", async ({
  request,
}) => {
  const { usableExports } = await inspectVisualAssets(process.cwd());
  for (const path of new Set(visualPlacements.map((entry) => entry.path))) {
    const response = await request.get(preview + path);
    expect(response.status(), path).toBe(200);
    const html = await response.text();
    for (const { id, slot, profile } of visualPlacements.filter(
      (entry) => entry.path === path,
    )) {
      const expected = imageProfiles[profile].variants
        .map(({ pixels: [width] }) =>
          exportFilename(plannedOriginals[id].fileStem, profile, width),
        )
        .filter((name) => usableExports.has(name));
      const markup = html.match(
        new RegExp(
          `<figure[^>]*data-visual-id="${id}" data-visual-slot="${slot}"[^>]*>.*?</figure>`,
          "s",
        ),
      )?.[0];
      expect(markup, path).toBeDefined();
      if (expected.length) {
        expect(markup).not.toContain('aria-hidden="true"');
        for (const filename of expected)
          expect(markup).toContain(`/visual-assets/${filename}`);
      } else {
        expect(markup).toContain('aria-hidden="true"');
        expect(markup).not.toContain("<img");
      }
    }
  }
});

test("published rendering keeps the content and contact links when images are absent", async ({
  page,
}) => {
  for (const [, path] of samples) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(main.locator('.visual-slot[aria-hidden="true"]')).toHaveCount(
      0,
    );
    await expect(
      main.locator('a[href^="tel:"], a[href="/contacto/"]').first(),
    ).toBeVisible();
  }
});

for (const [label, path] of samples) {
  test(`Preview keeps its layout and accessible navigation at ${path}`, async ({
    page,
    context,
    isMobile,
  }, testInfo) => {
    await context.route("**/*", (route) =>
      new URL(route.request().url()).origin === preview
        ? route.continue()
        : route.abort(),
    );
    const failedImages: string[] = [];
    page.on("response", (response) => {
      if (
        response.request().resourceType() === "image" &&
        response.status() >= 400
      ) {
        failedImages.push(response.url());
      }
    });
    const response = await page.goto(preview + path);
    expect(response?.status()).toBe(200);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(
      main.locator('a[href^="tel:"], a[href="/contacto/"]').first(),
    ).toBeVisible();
    const hero = main.locator('[data-visual-slot="hero"]');
    const card = main.locator('[data-visual-slot="card"]').first();
    for (const [slot, ratio] of [
      [hero, isMobile ? 4 / 3 : 16 / 9],
      [card, 4 / 3],
    ] as const) {
      if (await slot.count()) {
        const bounds = await slot.boundingBox();
        expect(bounds).not.toBeNull();
        expect(bounds!.width / bounds!.height).toBeCloseTo(ratio, 2);
        if ((await slot.getAttribute("aria-hidden")) === "true") {
          await expect(slot.locator("img")).toHaveCount(0);
        } else {
          await expect(slot.locator("img")).toHaveCount(1);
        }
      }
    }
    if (await card.count()) {
      const link = card.locator("xpath=..").getByRole("link");
      const target = await link.boundingBox();
      expect(target?.height).toBeGreaterThanOrEqual(44);
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    await testInfo.attach(label, {
      body: await page.screenshot({ fullPage: true }),
      contentType: "image/png",
    });
    expect(failedImages).toEqual([]);
  });
}
