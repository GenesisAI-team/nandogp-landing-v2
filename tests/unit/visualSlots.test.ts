import { describe, expect, it, vi } from "vitest";
import { nationalHubPath } from "../../src/config/servicePages";
import { serviceIndexPath } from "../../src/config/sitePaths";
import { plannedOriginals } from "../../src/config/visualAssetManifest";
import {
  findVisualSlot,
  resolveVisualImage,
} from "../../src/presentation/visualSlots";

const original = plannedOriginals["S03-hero"];
const hero640 = "S03-hero-mudanzas-nacionales-hero-640w.webp";
const hero960 = "S03-hero-mudanzas-nacionales-hero-960w.webp";
const card320 = "S03-hero-mudanzas-nacionales-card-320w.webp";
const delivery = {
  status: "integrado",
  source: { author: "Fixture", reference: "Fixture", usageRights: "Fixture" },
  approvalReference: "Fixture",
  master: { filename: "fixture.png", pixels: [2880, 1620], bytes: 42 },
  exports: [
    { filename: hero640, pixels: [640, 360], bytes: 42 },
    { filename: hero960, pixels: [960, 540], bytes: 42 },
    { filename: card320, pixels: [320, 240], bytes: 42 },
  ],
  classification: "ilustrativa",
  focal: [0.25, 0.75],
  alt: "Rectángulos de una muestra sintética",
} as const;

describe("visual slots", () => {
  it("uses the same ID with different profiles for hub and index card", () => {
    expect(findVisualSlot(nationalHubPath, "hero")).toEqual({
      id: "S03-hero",
      profile: "hero",
    });
    expect(findVisualSlot(serviceIndexPath, "card", nationalHubPath)).toEqual({
      id: "S03-hero",
      profile: "card",
    });
    expect(findVisualSlot(serviceIndexPath, "card")).toBeUndefined();
  });

  it("uses the distinct locality card declared as a primary placement", () => {
    expect(findVisualSlot("/mudanzas/", "card", "/mudanzas/burlada/")).toEqual({
      id: "L01-card",
      profile: "card",
    });
    expect(findVisualSlot("/mudanzas/burlada/", "hero")).toEqual({
      id: "L01-hero",
      profile: "hero",
    });
  });
});

describe("visual delivery", () => {
  it("ignores unintegrated assets, even if a matching export exists", () => {
    const exists = vi.fn(() => true);
    for (const pending of [
      original,
      { ...original, delivery: { ...delivery, status: "aprobado" } as const },
    ]) {
      expect(
        resolveVisualImage(pending, "hero", exists, false),
      ).toBeUndefined();
    }
    expect(exists).not.toHaveBeenCalled();
  });

  it("omits a source when the profile or its files are missing", () => {
    const integrated = { ...original, delivery };
    expect(
      resolveVisualImage(integrated, "hero", () => false, false),
    ).toBeUndefined();
    expect(
      resolveVisualImage(integrated, "detail", () => true, false),
    ).toBeUndefined();
  });

  it("publishes only existing, declared variants with dimensions and the approved focal point", () => {
    expect(
      resolveVisualImage({ ...original, delivery }, "hero", () => true, false),
    ).toEqual({
      src: `/visual-assets/${hero960}`,
      srcset: `/visual-assets/${hero640} 640w, /visual-assets/${hero960} 960w`,
      width: 960,
      height: 540,
      alt: delivery.alt,
      focal: "25% 75%",
      illustrative: true,
    });
  });

  it("falls back to the available size and keeps a linked card decorative", () => {
    const integrated = {
      ...original,
      delivery: { ...delivery, classification: "real" } as const,
    };
    const exists = (filename: string) => filename !== hero960;
    expect(resolveVisualImage(integrated, "hero", exists, false)).toMatchObject(
      {
        src: `/visual-assets/${hero640}`,
        srcset: `/visual-assets/${hero640} 640w`,
      },
    );
    expect(resolveVisualImage(integrated, "card", exists, true)).toEqual({
      src: `/visual-assets/${card320}`,
      srcset: `/visual-assets/${card320} 320w`,
      width: 320,
      height: 240,
      alt: "",
      focal: "25% 75%",
      illustrative: false,
    });
  });
});
