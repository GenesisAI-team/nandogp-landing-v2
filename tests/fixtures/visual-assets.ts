import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import {
  exportFilename,
  imageProfiles,
  plannedOriginals,
  visualAssetDirectory,
} from "../../src/config/visualAssetManifest.ts";
import { visualMasterDirectory } from "../../src/infrastructure/visualAssetPipeline.ts";

const { fileStem } = plannedOriginals["S03-hero"];
const testPattern = Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="48"><path fill="#815646" d="M0 0h64v48H0z"/><path fill="#e1ae74" d="M4 13h34v20H4z"/><path fill="#3c342f" d="M40 22h19v23H40z"/></svg>',
);

async function makeMaster() {
  return sharp(testPattern)
    .resize(...imageProfiles.hero.minMasterPixels, { fit: "fill" })
    .png({ compressionLevel: 1 })
    .toBuffer();
}

type Variant = (typeof imageProfiles)["hero" | "card"]["variants"][number];
const cachedExports = new Map<string, Promise<Buffer>>();
let masterData: Promise<Buffer> | undefined;

function makeExport({ pixels }: Variant) {
  const dimensions = pixels.join("x");
  const exportData =
    cachedExports.get(dimensions) ??
    sharp(testPattern)
      .resize(pixels[0], pixels[1], { fit: "fill" })
      .webp()
      .toBuffer();
  cachedExports.set(dimensions, exportData);
  return exportData;
}

export async function makeDelivery(root: string, withCard: boolean) {
  const exportDir = join(root, "public", visualAssetDirectory);
  const masterDir = join(root, visualMasterDirectory);
  await Promise.all([
    mkdir(exportDir, { recursive: true }),
    mkdir(masterDir, { recursive: true }),
  ]);
  const filename = `${fileStem}-master.png`;
  const pixels = imageProfiles.hero.minMasterPixels;
  const master = await (masterData ??= makeMaster());
  await writeFile(join(masterDir, filename), master);
  const profiles = withCard ? (["hero", "card"] as const) : (["hero"] as const);
  const exports = await Promise.all(
    profiles.flatMap((profile) =>
      imageProfiles[profile].variants.map(async (variant) => {
        const { pixels } = variant;
        const filename = exportFilename(fileStem, profile, pixels[0]);
        const data = await makeExport(variant);
        await writeFile(join(exportDir, filename), data);
        return { filename, pixels, bytes: data.byteLength };
      }),
    ),
  );
  return {
    status: "integrado",
    source: { author: "Fixture", reference: "Fixture", usageRights: "Fixture" },
    approvalReference: "Fixture",
    master: { filename, pixels, bytes: master.byteLength },
    exports,
    classification: "ilustrativa",
    focal: [0.25, 0.75],
    alt: "Rectángulos de una muestra sintética",
  } as const;
}
