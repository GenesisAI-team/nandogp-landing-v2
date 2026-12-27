import { copyFile, mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  plannedOriginals,
  type OriginalId,
  type PlannedOriginal,
} from "../../src/config/visualAssetManifest";
import { listAssetFiles } from "../../src/infrastructure/visualAssetFiles";
import {
  inspectExistingVisualAssets,
  inspectVisualAssets,
} from "../../src/infrastructure/visualAssetPipeline";
import { getVisualExports } from "../../src/infrastructure/visualAssetRendering";
import { makeDelivery } from "../fixtures/visual-assets";

vi.setConfig({ testTimeout: 20000 });

const id = "S03-hero";
const pendingOriginals = Object.fromEntries(
  Object.entries(plannedOriginals).map(([id, entry]) => [
    id,
    { ...entry, delivery: undefined },
  ]),
) as Record<OriginalId, PlannedOriginal>;
const original = pendingOriginals[id];
const cardPending = "S03-hero | /servicios/ | card | export missing";
let root: string;

beforeEach(async () => {
  const scratch = join(process.cwd(), "node_modules", ".cache");
  await mkdir(scratch, { recursive: true });
  root = await mkdtemp(join(scratch, "asset-unit-"));
});

afterEach(async () => {
  await rm(root, { force: true, recursive: true });
});

describe("visual asset inventory", () => {
  it("reports all 75 pending placements without delivery directories", async () => {
    const report = await inspectVisualAssets(root, pendingOriginals);
    expect(report.errors).toEqual([]);
    expect(report.pending).toHaveLength(75);
    expect(new Set(report.pending).size).toBe(75);
    expect(report).toMatchObject({ rendered: 0, ready: 0 });
  });

  it("resolves the partial delivery and the later addition by the same ID", async () => {
    const delivery = await makeDelivery(root, false);
    const originals = { ...pendingOriginals, [id]: { ...original, delivery } };
    expect(await inspectVisualAssets(root, originals)).toMatchObject({
      errors: [],
      pending: expect.arrayContaining([cardPending]),
      rendered: 1,
      ready: 1,
      usableExports: new Set(delivery.exports.map(({ filename }) => filename)),
    });
    const full = await makeDelivery(root, true);
    const report = await inspectVisualAssets(root, {
      ...originals,
      [id]: { ...original, delivery: full },
    });
    expect(report.pending).toHaveLength(73);
    expect(report.pending).not.toContain(cardPending);
    expect(report.errors).toEqual([]);
    expect(report).toMatchObject({ rendered: 2, ready: 2 });
  });

  it("reports a missing imported size while allowing other responsive sizes", async () => {
    const delivery = await makeDelivery(root, false);
    const { filename } = delivery.exports[0]!;
    await rm(join(root, "public/visual-assets", filename));
    const report = await inspectVisualAssets(root, {
      ...pendingOriginals,
      [id]: { ...original, delivery },
    });
    expect(report.errors).toEqual([]);
    expect(report.pending).toContain(
      `S03-hero | /servicios/mudanzas-nacionales/ | hero | exports incomplete (${filename})`,
    );
    expect(report.usableExports.size).toBe(3);
    expect(report).toMatchObject({ rendered: 1, ready: 0 });
  });

  it("checks data for approved deliveries and waits for integration and editorial clearance", async () => {
    const delivery = await makeDelivery(root, false);
    await rm(join(root, "visual-masters", delivery.master.filename));
    for (const edit of [
      { status: "aprobado" } as const,
      { source: { ...delivery.source, usageRights: "" }, alt: "" },
    ]) {
      const report = await inspectVisualAssets(root, {
        ...pendingOriginals,
        [id]: { ...original, delivery: { ...delivery, ...edit } },
      });
      expect(report.errors).toEqual([]);
      expect(report.pending).toContain(
        "S03-hero | /servicios/mudanzas-nacionales/ | master missing",
      );
      expect(report.pending).toContain(
        "S03-hero | /servicios/ | card | awaiting integration or editorial approval",
      );
      expect(report.usableExports.size).toBe(0);
      if ("alt" in edit) {
        expect(report.pending).toContain(
          "S03-hero | /servicios/mudanzas-nacionales/ | alt missing",
        );
        expect(report.pending).toContain(
          "S03-hero | /servicios/mudanzas-nacionales/ | license missing",
        );
      }
    }
  });

  it("reports corrupt, wrong-format, orphan and duplicate files and declarations", async () => {
    const delivery = await makeDelivery(root, false);
    const [first, second, third, fourth] = delivery.exports;
    const directory = join(root, "public/visual-assets");
    await Promise.all([
      copyFile(
        join(directory, second!.filename),
        join(directory, "orphan.webp"),
      ),
      writeFile(join(directory, first!.filename), "truncated WebP"),
      sharp({ create: { width: 1, height: 1, channels: 3, background: "red" } })
        .png()
        .toFile(join(directory, third!.filename)),
      mkdir(join(directory, "subdirectory")),
    ]);
    const report = await inspectVisualAssets(root, {
      ...pendingOriginals,
      [id]: {
        ...original,
        delivery: {
          ...delivery,
          master: { ...delivery.master, bytes: 42 },
          exports: [
            ...delivery.exports.slice(0, 3),
            { ...second! },
            { ...second!, filename: "../invalid.webp" },
            { ...fourth!, bytes: 42 },
          ],
        },
      },
    });
    expect(report.errors).toEqual(
      expect.arrayContaining([
        `visual-assets/${second!.filename} | duplicate of visual-assets/orphan.webp`,
        "visual-assets/orphan.webp | orphan file",
        "visual-assets/subdirectory | unexpected directory entry",
        `visual-assets/${first!.filename} | invalid image file`,
        `visual-assets/${third!.filename} | invalid image file`,
        `S03-hero | ${delivery.master.filename} | master dimensions or bytes invalid`,
        `S03-hero | ${second!.filename} | invalid or duplicate export declaration`,
        "S03-hero | ../invalid.webp | invalid or duplicate export declaration",
        `S03-hero | ${fourth!.filename} | export dimensions or bytes invalid`,
      ]),
    );
    expect(report.usableExports).toEqual(new Set([second!.filename]));
  });

  it("checks profile pixels and the byte budget independently of the manifest metadata", async () => {
    const delivery = await makeDelivery(root, false);
    const [first, second, third, fourth] = delivery.exports;
    const directory = join(root, "public/visual-assets");
    const shape = { channels: 3, background: "red" } as const;
    const [wrongWidth, wrongHeight, oversized] = await Promise.all([
      sharp({ create: { ...shape, width: 639, height: 360 } })
        .webp()
        .toFile(join(directory, first!.filename)),
      sharp({ create: { ...shape, width: 960, height: 539 } })
        .webp()
        .toFile(join(directory, second!.filename)),
      sharp({ create: { ...shape, width: 1440, height: 810 } })
        .withXmp(
          `<x:xmpmeta xmlns:x="adobe:ns:meta/">${"x".repeat(220000)}</x:xmpmeta>`,
        )
        .webp()
        .toFile(join(directory, third!.filename)),
    ]);
    const report = await inspectVisualAssets(root, {
      ...pendingOriginals,
      [id]: {
        ...original,
        delivery: {
          ...delivery,
          exports: [
            ...[wrongWidth, wrongHeight, oversized].map(
              ({ width, height, size }, index) => ({
                filename: delivery.exports[index]!.filename,
                pixels: [width, height] as const,
                bytes: size,
              }),
            ),
            fourth!,
          ],
        },
      },
    });
    expect(oversized.size).toBeGreaterThan(210000);
    expect(report.errors).toEqual(
      [first, second, third].map(
        (entry) =>
          `S03-hero | ${entry!.filename} | export dimensions or bytes invalid`,
      ),
    );
    expect(report.usableExports).toEqual(new Set([fourth!.filename]));
  });

  it("checks the manifest against published routes, slots and the ID filename", async () => {
    const delivery = await makeDelivery(root, false);
    const report = await inspectVisualAssets(root, {
      ...pendingOriginals,
      [id]: { ...original, slug: "incorrecto", fileStem: "incorrecto" },
      "S02-hero": {
        ...pendingOriginals["S02-hero"],
        primary: {
          ...pendingOriginals["S02-hero"].primary,
          path: "/servicios/incorrecto/",
        },
      },
      F01: {
        ...pendingOriginals.F01,
        delivery: {
          ...delivery,
          master: { ...delivery.master, filename: "../wrong.png" },
          exports: [],
        },
      },
    });
    expect(report.errors).toEqual(
      expect.arrayContaining([
        "S03-hero | /servicios/mudanzas-nacionales/ | invalid manifest identity",
        "S02-hero | /servicios/incorrecto/ | hero | /servicios/mudanzas-particulares/ | invalid or duplicate placement",
        "S02-hero | /servicios/mudanzas-particulares/ | invalid manifest identity",
        "F01 | ../wrong.png | invalid master filename",
      ]),
    );
  });
});

it("checks all 18 existing WebP and detects missing originals", async () => {
  expect(await inspectExistingVisualAssets(process.cwd())).toEqual([]);
  const missing = await inspectExistingVisualAssets(root);
  expect(missing).toHaveLength(18);
  expect(missing).toContain("/Nando-bg.webp | original missing or changed");
});

it("surfaces directory access errors", async () => {
  const file = join(root, "regular-file");
  await writeFile(file, "");
  await expect(listAssetFiles(file)).rejects.toMatchObject({ code: "ENOTDIR" });
});

it("shares validation across a static build and within each development request", async () => {
  const first = {};
  const second = {};
  const build = getVisualExports(false, first);
  const dev = getVisualExports(true, first);
  expect(getVisualExports(false, second)).toBe(build);
  expect(getVisualExports(true, first)).toBe(dev);
  expect(getVisualExports(true, second)).not.toBe(dev);
  expect(await build).toEqual(await dev);
});
