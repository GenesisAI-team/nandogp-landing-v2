import { staticRoutes } from "./src/infrastructure/static-routing.ts";

export const config = {
  framework: "astro",
  buildCommand: "pnpm run build",
  outputDirectory: "dist",
  routes: [...staticRoutes(), { handle: "filesystem" }],
};
