import { describe, expect, it } from "vitest";
import {
  deliveryProblems,
  variantState,
} from "../../src/application/visualAssetReadiness";
import { imageProfiles } from "../../src/config/visualAssetManifest";

const approved = {
  source: {
    author: "fixture author",
    reference: "fixture source",
    usageRights: "fixture rights",
    geographicReference: "fixture location",
  },
  approvalReference: "fixture approval",
  classification: "real",
  focal: [0, 1],
  alt: "Cuadrados de prueba",
} as const;

describe("readiness of a delivered image", () => {
  it.each(["S03-hero", "L01-card", "N01", "F01"])(
    "accepts the approved fields for %s",
    (id) => expect(deliveryProblems(id, approved)).toEqual([]),
  );

  it("reports each missing approval field independently", () => {
    expect(
      deliveryProblems("L01-card", {
        source: { author: " ", reference: "", usageRights: "  " },
        approvalReference: "",
        classification: "ilustrativa",
        focal: [-0.01, 1],
        alt: " ",
      }),
    ).toEqual([
      "source missing",
      "license missing",
      "geographic reference missing",
      "approval missing",
      "alt missing",
      "focal invalid",
    ]);
  });

  it.each([
    [1.01, 0],
    [0, -0.01],
    [NaN, 0],
  ] as const)("rejects invalid focal coordinates %s and %s", (x, y) =>
    expect(
      deliveryProblems("S03-hero", { ...approved, focal: [x, y] }),
    ).toEqual(["focal invalid"]),
  );

  it("requires a real photo for the company and a known classification everywhere", () => {
    expect(
      deliveryProblems("F02", { ...approved, classification: "ilustrativa" }),
    ).toEqual(["classification invalid"]);
    expect(
      deliveryProblems("S03-hero", { ...approved, classification: "" }),
    ).toEqual(["classification invalid"]);
    expect(
      deliveryProblems("S03-hero", {
        ...approved,
        classification: "ilustrativa",
      }),
    ).toEqual([]);
  });

  it.each([
    [0, "export missing"],
    [1, "exports incomplete"],
    [3, undefined],
  ] as const)(
    "reports profile completeness for %i usable sizes",
    (count, reason) => {
      expect(variantState(imageProfiles.card.variants, count)).toBe(reason);
    },
  );
});

it("reports missing source fields and checks geographic references by policy", () => {
  for (const source of [
    { ...approved.source, author: " " },
    { ...approved.source, reference: " " },
  ]) {
    expect(deliveryProblems("S03-hero", { ...approved, source })).toEqual([
      "source missing",
    ]);
  }
  const source = { ...approved.source, geographicReference: " " };
  expect(deliveryProblems("N01", { ...approved, source })).toEqual([
    "geographic reference missing",
  ]);
  expect(deliveryProblems("F01", { ...approved, source })).toEqual([]);
});

it("accepts empty alt only for decorative placements", () => {
  expect(deliveryProblems("L01-card", { ...approved, alt: "" }, true)).toEqual(
    [],
  );
  expect(deliveryProblems("S03-hero", { ...approved, alt: "" })).toEqual([
    "alt missing",
  ]);
});
