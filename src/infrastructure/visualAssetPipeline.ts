import { join } from "node:path";
import {
  deliveryProblems,
  variantState,
} from "../application/visualAssetReadiness.ts";
import { localityIndex } from "../config/localityPages.ts";
import { publishedCommercialPaths } from "../config/sitePaths.ts";
import {
  existingAssets,
  exportFilename,
  getVisualPlacements,
  imageProfiles,
  plannedOriginals,
  visualAssetDirectory,
  type OriginalId,
} from "../config/visualAssetManifest.ts";
import {
  inspectVisualFile,
  listAssetFiles,
  masterExtensions,
  type VisualFile,
} from "./visualAssetFiles.ts";

export const visualMasterDirectory = "visual-masters";
const published = new Set(publishedCommercialPaths);

function matchesDeclaration(
  file: VisualFile,
  declaration: Pick<VisualFile, "pixels" | "bytes">,
) {
  return (
    file.bytes === declaration.bytes &&
    file.pixels[0] === declaration.pixels[0] &&
    file.pixels[1] === declaration.pixels[1]
  );
}

async function scanDirectory(
  directory: string,
  label: string,
  fingerprints: Map<string, string>,
  errors: string[],
) {
  const files = new Map<string, VisualFile | null>();
  const entries = await listAssetFiles(directory);
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const path = `${label}/${entry.name}`;
    if (!entry.isFile()) {
      errors.push(`${path} | unexpected directory entry`);
      continue;
    }
    try {
      const file = await inspectVisualFile(directory, entry.name);
      const duplicate = fingerprints.get(file.digest);
      if (duplicate) errors.push(`${path} | duplicate of ${duplicate}`);
      else fingerprints.set(file.digest, path);
      files.set(entry.name, file);
    } catch {
      files.set(entry.name, null);
      errors.push(`${path} | invalid image file`);
    }
  }
  return files;
}

export async function inspectVisualAssets(
  root: string,
  originals = plannedOriginals,
) {
  const exportDir = join(root, "public", visualAssetDirectory);
  const masterDir = join(root, visualMasterDirectory);
  const errors: string[] = [];
  const pending: string[] = [];
  const usableExports = new Set<string>();
  const readyIds = new Set<OriginalId>();
  const fingerprints = new Map<string, string>();
  const masterFiles = await scanDirectory(
    masterDir,
    visualMasterDirectory,
    fingerprints,
    errors,
  );
  const exportFiles = await scanDirectory(
    exportDir,
    visualAssetDirectory,
    fingerprints,
    errors,
  );
  const orphanMasters = new Set(masterFiles.keys());
  const orphanExports = new Set(exportFiles.keys());
  const ids = Object.keys(originals) as OriginalId[];
  const placements = getVisualPlacements(originals);

  const placementKeys = new Set<string>();
  for (const { id, path, slot } of placements) {
    const key = `${path} | ${slot} | ${originals[id].canonicalPath}`;
    if (!published.has(path) || placementKeys.has(key)) {
      errors.push(`${id} | ${key} | invalid or duplicate placement`);
    }
    placementKeys.add(key);
  }

  for (const id of ids) {
    const { canonicalPath, primary, slug, fileStem, delivery } = originals[id];
    if (
      !published.has(canonicalPath) ||
      !canonicalPath.endsWith(`/${slug}/`) ||
      fileStem !== `${id}-${slug}` ||
      primary.path !==
        (primary.slot === "card" ? localityIndex.path : canonicalPath)
    ) {
      errors.push(`${id} | ${canonicalPath} | invalid manifest identity`);
      continue;
    }
    if (!delivery || delivery.status === "pendiente") continue;

    const problems = deliveryProblems(id, delivery, primary.slot === "card");
    const canRender = problems.length === 0 && delivery.status === "integrado";
    if (canRender) readyIds.add(id);
    for (const problem of problems)
      pending.push(`${id} | ${canonicalPath} | ${problem}`);
    const { master } = delivery;
    if (
      masterExtensions.some(
        (ext) => master.filename === `${fileStem}-master${ext}`,
      )
    ) {
      orphanMasters.delete(master.filename);
      const file = masterFiles.get(master.filename);
      const [minWidth, minHeight] =
        imageProfiles[primary.profile].minMasterPixels;
      if (!file) {
        pending.push(`${id} | ${canonicalPath} | master missing`);
      } else if (
        !matchesDeclaration(file, master) ||
        file.pixels[0] < minWidth ||
        file.pixels[1] < minHeight
      ) {
        errors.push(
          `${id} | ${master.filename} | master dimensions or bytes invalid`,
        );
      }
    } else {
      errors.push(`${id} | ${master.filename} | invalid master filename`);
    }

    const variants = new Map(
      placements
        .filter((placement) => placement.id === id)
        .flatMap(({ profile }) =>
          imageProfiles[profile].variants.map(
            (variant) =>
              [
                exportFilename(fileStem, profile, variant.pixels[0]),
                variant,
              ] as const,
          ),
        ),
    );
    const declared = new Set<string>();
    for (const entry of delivery.exports) {
      const variant = variants.get(entry.filename);
      if (!variant || declared.has(entry.filename)) {
        errors.push(
          `${id} | ${entry.filename} | invalid or duplicate export declaration`,
        );
        continue;
      }
      declared.add(entry.filename);
      orphanExports.delete(entry.filename);
      const file = exportFiles.get(entry.filename);
      if (!file) continue;
      if (
        !matchesDeclaration(file, entry) ||
        file.pixels[0] !== variant.pixels[0] ||
        file.pixels[1] !== variant.pixels[1] ||
        file.bytes > variant.maxBytes
      ) {
        errors.push(
          `${id} | ${entry.filename} | export dimensions or bytes invalid`,
        );
        continue;
      }
      if (canRender) usableExports.add(entry.filename);
    }
  }

  for (const filename of orphanMasters)
    errors.push(`${visualMasterDirectory}/${filename} | orphan file`);
  for (const filename of orphanExports)
    errors.push(`${visualAssetDirectory}/${filename} | orphan file`);

  let rendered = 0;
  let ready = 0;
  for (const { id, path, slot, profile } of placements) {
    const { delivery, fileStem } = originals[id];
    const label = `${id} | ${path} | ${slot}`;
    if (!delivery || delivery.status === "pendiente") {
      pending.push(
        `${label} | pending (master, exports, license and alt approval)`,
      );
      continue;
    }
    if (!readyIds.has(id)) {
      pending.push(`${label} | awaiting integration or editorial approval`);
      continue;
    }
    const variants = imageProfiles[profile].variants;
    const missing = variants
      .map(({ pixels: [width] }) => exportFilename(fileStem, profile, width))
      .filter((filename) => !usableExports.has(filename));
    const available = variants.length - missing.length;
    if (available > 0) rendered++;
    const reason = variantState(variants, available);
    if (reason) {
      const names = available > 0 ? ` (${missing.join(", ")})` : "";
      pending.push(`${label} | ${reason}${names}`);
    } else ready++;
  }
  return { errors, pending, usableExports, rendered, ready };
}

export async function inspectExistingVisualAssets(root: string) {
  const errors: string[] = [];
  for (const [path, expected] of Object.entries(existingAssets)) {
    const file = await inspectVisualFile(
      join(root, "public"),
      path.slice(1),
    ).catch(() => undefined);
    if (!file || !matchesDeclaration(file, expected)) {
      errors.push(`${path} | original missing or changed`);
    }
  }
  return errors;
}
