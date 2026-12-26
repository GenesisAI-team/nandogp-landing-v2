import {
  existingAssets,
  plannedOriginals,
  visualPlacements,
} from "../src/config/visualAssetManifest.ts";
import {
  inspectExistingVisualAssets,
  inspectVisualAssets,
} from "../src/infrastructure/visualAssetPipeline.ts";

const launch = process.argv.includes("--launch");
const root = process.cwd();
const [assets, legacyErrors] = await Promise.all([
  inspectVisualAssets(root),
  inspectExistingVisualAssets(root),
]);
const errors = [...legacyErrors, ...assets.errors];
console.log(
  `${Object.keys(existingAssets).length} existing WebP | ${Object.keys(plannedOriginals).length} planned masters | ${visualPlacements.length} placements | ${assets.rendered} rendered | ${assets.ready} with all sizes`,
);
for (const row of assets.pending) console.log(row);
for (const error of errors) console.error(error);
console.log(`${assets.pending.length} pending rows | ${errors.length} errors`);
if (errors.length || (launch && assets.pending.length)) process.exitCode = 1;
