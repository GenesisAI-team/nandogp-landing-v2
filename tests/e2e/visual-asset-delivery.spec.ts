import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { once } from "node:events";
import {
  access,
  cp,
  mkdtemp,
  readFile,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { nationalHubPath } from "../../src/config/servicePages";
import { serviceIndexPath } from "../../src/config/sitePaths";
import { imageProfiles } from "../../src/config/visualAssetManifest";
import { makeDelivery } from "../fixtures/visual-assets";

const root = process.cwd();
const astro = join(root, "node_modules/astro/bin/astro.mjs");
const env = {
  ...process.env,
  NANDOGP_E2E_BUILD: "",
  NANDOGP_VISUAL_PREVIEW: "1",
  VERCEL_ENV: "",
  PUBLIC_ROLLBAR_ENABLED: "false",
  VITE_GTM_ID: "",
  VITE_ADS_WHATSAPP_SEND_TO: "",
  VITE_ADS_PHONE_SEND_TO: "",
};
const missingCard = "S03-hero | /servicios/ | card | export missing";

function run(
  cwd: string,
  script: "build" | "assets:report" | "assets:launch",
  expectedStatus = 0,
) {
  const args =
    script === "build"
      ? [astro, "build"]
      : [
          join(cwd, "scripts/reportVisualAssets.ts"),
          ...(script === "assets:launch" ? ["--launch"] : []),
        ];
  const result = spawnSync(process.execPath, args, {
    cwd,
    env,
    encoding: "utf8",
    timeout: 120_000,
  });
  expect(
    result.status,
    result.error?.message ?? result.stdout + result.stderr,
  ).toBe(expectedStatus);
  return result.stdout;
}

function startPreview(cwd: string, port: number) {
  return spawn(
    process.execPath,
    [
      astro,
      "preview",
      "--host",
      "127.0.0.1",
      "--port",
      String(port),
      "--ignore-lock",
    ],
    { cwd, env, stdio: ["ignore", "pipe", "pipe"] },
  );
}

async function ready(server: ChildProcess, url: string) {
  let output = "";
  server.stdout?.on("data", (chunk) => {
    output += chunk;
  });
  server.stderr?.on("data", (chunk) => {
    output += chunk;
  });
  await expect
    .poll(
      async () => {
        if (server.exitCode !== null) throw new Error(output);
        try {
          return (await fetch(url)).status;
        } catch (error) {
          return `${String(error)}
${output}`;
        }
      },
      { timeout: 30_000 },
    )
    .toBe(200);
}

async function stop(child: ChildProcess | undefined) {
  if (!child || child.exitCode !== null || child.signalCode !== null) return;
  const exited = once(child, "exit");
  child.kill();
  await exited;
}

test("S03 uses the delivered hero and gains its independent card on the next build", async ({
  page,
  context,
  isMobile,
}, testInfo) => {
  test.setTimeout(300_000);
  const sandbox = await mkdtemp(join(tmpdir(), "nandogp-asset-delivery-"));
  const port = isMobile ? 4192 : 4191;
  const origin = `http://127.0.0.1:${port}`;
  let preview: ChildProcess | undefined;
  try {
    await Promise.all([
      ...[
        "src",
        "public",
        "scripts",
        "package.json",
        "pnpm-lock.yaml",
        "astro.config.mjs",
        "tsconfig.json",
      ].map((item) =>
        cp(join(root, item), join(sandbox, item), {
          recursive: true,
          filter: (filename) => filename !== join(root, "public/visual-assets"),
        }),
      ),
      symlink(join(root, "node_modules"), join(sandbox, "node_modules"), "dir"),
    ]);
    const manifestPath = join(sandbox, "src/config/visualAssetManifest.ts");
    const manifest = await readFile(manifestPath, "utf8");
    async function importDelivery(withCard: boolean) {
      const delivery = await makeDelivery(sandbox, withCard);
      const updated = manifest.replace(
        "  originals;",
        `  { ...originals, "S03-hero": { ...originals["S03-hero"], delivery: ${JSON.stringify(delivery)} } };`,
      );
      expect(updated).not.toBe(manifest);
      await writeFile(manifestPath, updated);
      return delivery;
    }

    await context.route("**/*", (route) =>
      new URL(route.request().url()).origin === origin
        ? route.continue()
        : route.abort(),
    );
    await page.addInitScript(() => {
      const metrics = { cls: 0, lcp: 0 };
      Object.assign(window, { visualFixtureMetrics: metrics });
      new PerformanceObserver((list) => {
        for (const raw of list.getEntries()) {
          const entry = raw as PerformanceEntry & {
            value: number;
            hadRecentInput: boolean;
          };
          if (!entry.hadRecentInput) metrics.cls += entry.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
      new PerformanceObserver((list) => {
        metrics.lcp = list.getEntries().at(-1)?.startTime ?? 0;
      }).observe({ type: "largest-contentful-paint", buffered: true });
    });
    const assetFailures: string[] = [];
    page.on("response", (response) => {
      if (
        response.request().resourceType() === "image" &&
        response.status() >= 400
      ) {
        assetFailures.push(response.url());
      }
    });

    const delivery = await importDelivery(false);
    const partialReport = run(sandbox, "assets:report");
    expect(partialReport.split("\n")).toContain(missingCard);
    expect(run(sandbox, "assets:launch", 1).split("\n")).toContain(missingCard);
    await testInfo.attach("informe-s03-parcial", {
      body: partialReport,
      contentType: "text/plain",
    });
    const beforeBuild = performance.now();
    run(sandbox, "build");
    await access(join(sandbox, "dist/sitemap-index.xml"));
    const partialBuildMs = Math.round(performance.now() - beforeBuild);
    preview = startPreview(sandbox, port);
    await ready(preview, origin + nationalHubPath);

    await page.goto(origin + nationalHubPath);
    const hero = page.locator(
      '[data-visual-id="S03-hero"][data-visual-slot="hero"]',
    );
    const heroImage = hero.getByRole("img", { name: delivery.alt });
    await expect(heroImage).toHaveAttribute("loading", "eager");
    await expect(heroImage).toHaveAttribute("fetchpriority", "high");
    await expect(heroImage).toHaveAttribute("width", "1920");
    await expect(heroImage).toHaveAttribute("height", "1080");
    await expect(heroImage).toHaveAttribute(
      "srcset",
      /640w,.*960w,.*1440w,.*1920w/,
    );
    await expect(heroImage).toHaveAttribute("sizes", /50vw/);
    await expect(hero.getByText("Imagen ilustrativa")).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://www.transportesnandogp.com${nationalHubPath}`,
    );
    const seo = await page
      .locator('meta[property="og:image"], script[type="application/ld+json"]')
      .evaluateAll((nodes) => nodes.map((node) => node.outerHTML).join("\n"));
    expect(seo).not.toContain("S03-hero");
    const heroBounds = await hero.boundingBox();
    expect(heroBounds!.width / heroBounds!.height).toBeCloseTo(
      isMobile ? 4 / 3 : 16 / 9,
      2,
    );
    expect(
      await heroImage.evaluate((node) => getComputedStyle(node).objectPosition),
    ).toBe("25% 75%");
    const heroResource = await heroImage.evaluate(
      async (node: HTMLImageElement) => {
        await node.decode();
        const entry = performance.getEntriesByName(
          node.currentSrc,
        )[0] as PerformanceResourceTiming;
        return { src: node.currentSrc, bytes: entry.decodedBodySize };
      },
    );
    const selected = imageProfiles.hero.variants.find(({ pixels: [width] }) =>
      heroResource.src.endsWith(`-${width}w.webp`),
    );
    expect(selected).toBeDefined();
    expect(heroResource.bytes).toBeGreaterThan(0);
    expect(heroResource.bytes).toBeLessThanOrEqual(selected!.maxBytes);
    await expect
      .poll(() =>
        page.evaluate(
          () =>
            (window as Window & { visualFixtureMetrics?: { lcp: number } })
              .visualFixtureMetrics?.lcp,
        ),
      )
      .toBeGreaterThan(0);
    const metrics = await page.evaluate(
      () =>
        (
          window as Window & {
            visualFixtureMetrics?: { cls: number; lcp: number };
          }
        ).visualFixtureMetrics!,
    );
    expect(metrics.cls).toBeLessThanOrEqual(0.1);
    await testInfo.attach("s03-hero", {
      body: await page.screenshot(),
      contentType: "image/png",
    });

    await page.goto(origin + serviceIndexPath);
    const card = page.locator(
      '[data-visual-id="S03-hero"][data-visual-slot="card"]',
    );
    const cardLink = card
      .locator("..")
      .getByRole("link", { name: "Mudanzas nacionales" });
    await expect(card).toHaveAttribute("aria-hidden", "true");
    await expect(card.locator("img")).toHaveCount(0);
    await expect(cardLink).toHaveAttribute("href", nationalHubPath);
    await card.scrollIntoViewIfNeeded();
    const cardFallback = await card.boundingBox();
    await testInfo.attach("s03-card-pendiente", {
      body: await card.locator("xpath=..").screenshot(),
      contentType: "image/png",
    });
    await cardLink.click();
    await expect(page).toHaveURL(origin + nationalHubPath);

    await stop(preview);
    await importDelivery(true);
    const completedReport = run(sandbox, "assets:report");
    expect(completedReport).toContain(
      "75 placements | 2 rendered | 2 with all sizes",
    );
    expect(completedReport).not.toContain("S03-hero | /servicios/ | card |");
    await testInfo.attach("informe-s03-completo", {
      body: completedReport,
      contentType: "text/plain",
    });
    const beforeCompleteBuild = performance.now();
    run(sandbox, "build");
    await access(join(sandbox, "dist/sitemap-index.xml"));
    const completedBuildMs = Math.round(
      performance.now() - beforeCompleteBuild,
    );
    preview = startPreview(sandbox, port);
    await ready(preview, origin + serviceIndexPath);
    await page.goto(origin + serviceIndexPath);
    const cardImage = card.locator("img");
    await expect(cardImage).toHaveAttribute("alt", "");
    await expect(cardImage).toHaveAttribute("loading", "lazy");
    await expect(cardImage).not.toHaveAttribute("fetchpriority", "high");
    await expect(cardLink).toHaveAttribute("href", nationalHubPath);
    await expect(card).not.toHaveAttribute("aria-hidden", "true");
    await card.scrollIntoViewIfNeeded();
    const size = await card.boundingBox();
    expect(size!.width).toBeCloseTo(cardFallback!.width, 0);
    expect(size!.height).toBeCloseTo(cardFallback!.height, 0);
    const cardResource = await cardImage.evaluate(
      async (node: HTMLImageElement) => {
        await node.decode();
        return node.currentSrc;
      },
    );
    expect(cardResource).toMatch(/-card-(320|640|960)w\.webp$/);
    expect(assetFailures).toEqual([]);
    await testInfo.attach("s03-card-integrada", {
      body: await card.locator("xpath=..").screenshot(),
      contentType: "image/png",
    });
    await testInfo.attach("mediciones-s03", {
      body: JSON.stringify({
        ...metrics,
        heroResource,
        cardResource,
        partialBuildMs,
        completedBuildMs,
      }),
      contentType: "application/json",
    });
  } finally {
    await stop(preview);
    await rm(sandbox, { force: true, recursive: true });
  }
});
