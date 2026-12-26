import type { CommercialPath } from "../config/sitePaths";
import {
  imageProfiles,
  plannedOriginals,
  plannedReuses,
  type OriginalId,
} from "../config/visualAssetManifest";

type Original = (typeof plannedOriginals)[OriginalId];
export type VisualSlotName = Original["primary"]["slot"];
type ImageProfile = keyof typeof imageProfiles;

const originalIds = Object.keys(plannedOriginals) as OriginalId[];
export const visualAssetDirectory = "visual-assets";

export function findVisualSlot(
  path: CommercialPath,
  slot: VisualSlotName,
  subject: CommercialPath = path,
): { id: OriginalId; profile: ImageProfile } | undefined {
  for (const id of originalIds) {
    const { canonicalPath, primary } = plannedOriginals[id];
    if (
      canonicalPath === subject &&
      primary.path === path &&
      primary.slot === slot
    ) {
      return { id, profile: primary.profile };
    }
  }

  const reuse = plannedReuses.find(
    (entry) =>
      entry.path === path &&
      entry.slot === slot &&
      plannedOriginals[entry.id].canonicalPath === subject,
  );
  if (reuse) return { id: reuse.id, profile: reuse.profile };
}

export function resolveVisualImage(
  original: Original,
  profile: ImageProfile,
  exists: (filename: string) => boolean,
  decorative: boolean,
) {
  const { delivery, fileStem } = original;
  if (delivery?.status !== "integrado") return;

  const sources = imageProfiles[profile].variants.flatMap(
    ({ pixels: [width, height] }) => {
      const filename = `${fileStem}-${profile}-${width}w.webp`;
      const declared = delivery.exports.some(
        (entry) => entry.filename === filename,
      );
      return declared && exists(filename)
        ? [{ src: `/${visualAssetDirectory}/${filename}`, width, height }]
        : [];
    },
  );
  const image = sources.at(-1);
  if (!image) return;

  return {
    ...image,
    srcset: sources.map(({ src, width }) => `${src} ${width}w`).join(", "),
    alt: decorative ? "" : delivery.alt,
    focal: delivery.focal.map((coordinate) => `${coordinate * 100}%`).join(" "),
    illustrative: delivery.classification === "ilustrativa",
  };
}
