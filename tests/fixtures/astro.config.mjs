import { siteConfig } from "../../astro.config.mjs";

export default {
  ...siteConfig(),
  outDir: "./.astro-route-fixtures",
};
