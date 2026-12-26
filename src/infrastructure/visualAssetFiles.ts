import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import { extname, join } from "node:path";
import sharp from "sharp";

const formats = new Map([
  [".jpg", "jpeg"],
  [".jpeg", "jpeg"],
  [".png", "png"],
  [".tif", "tiff"],
  [".tiff", "tiff"],
  [".webp", "webp"],
]);

export const masterExtensions = [...formats.keys()];

export type VisualFile = {
  pixels: readonly [number, number];
  bytes: number;
  digest: string;
};

export async function listAssetFiles(directory: string) {
  try {
    return await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

export async function inspectVisualFile(directory: string, name: string) {
  const data = await readFile(join(directory, name));
  const image = sharp(data, { failOn: "warning" });
  const metadata = await image.metadata();
  if (
    metadata.format !== formats.get(extname(name)) ||
    (metadata.pages ?? 1) !== 1
  ) {
    throw new Error("type or frame count invalid");
  }

  // Force decoding in addition to checking the header.
  await image.resize(1, 1, { fastShrinkOnLoad: false }).raw().toBuffer();
  const { width, height } = metadata.autoOrient;
  return {
    pixels: [width, height],
    bytes: data.byteLength,
    digest: createHash("sha256").update(data).digest("hex"),
  } as const satisfies VisualFile;
}
