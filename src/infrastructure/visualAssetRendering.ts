import { inspectVisualAssets } from "./visualAssetPipeline.ts";

const byRequest = new WeakMap<object, Promise<Set<string>>>();
let buildExports: Promise<Set<string>> | undefined;

async function loadExports() {
  const { usableExports } = await inspectVisualAssets(process.cwd());
  return usableExports;
}

export function getVisualExports(dev: boolean, locals: object) {
  if (!dev) return (buildExports ??= loadExports());

  const exports = byRequest.get(locals) ?? loadExports();
  byRequest.set(locals, exports);
  return exports;
}
