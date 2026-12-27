import { staticRoutes } from "./src/infrastructure/static-routing.ts";

export const config = {
  framework: "astro",
  git: { deploymentEnabled: { "feat/GEN-165-pipeline-assets": false } },
  buildCommand: "pnpm run build",
  outputDirectory: "dist",
  routes: [...staticRoutes(), { handle: "filesystem" }],
};
