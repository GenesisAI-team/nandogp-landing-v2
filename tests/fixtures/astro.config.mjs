import { siteConfig } from "../../astro.config.mjs";
import { fixturePaths, syntheticPaths } from "./canonical-paths.ts";

const config = siteConfig(fixturePaths);
export default {
  ...config,
  outDir: "./.astro-route-fixtures",
  integrations: [
    ...config.integrations,
    {
      name: "gen-112-fixtures",
      hooks: {
        "astro:config:setup": ({ injectRoute }) => {
          for (const path of syntheticPaths) {
            injectRoute({
              pattern: path,
              entrypoint: "./tests/fixtures/canonical.astro",
            });
          }
        },
      },
    },
  ],
};
