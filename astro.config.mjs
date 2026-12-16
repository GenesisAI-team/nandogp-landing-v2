import process from "node:process";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwind from "@tailwindcss/vite";
import { loadEnv } from "vite";
import {
  canonicalUrl,
  h1Paths,
  publishedCommercialPaths,
  siteOrigin,
} from "./src/config/sitePaths.ts";
import { validateBuiltPaths } from "./src/infrastructure/static-routing.ts";

if (process.env.VERCEL_ENV === "production") {
  const ads = loadEnv("production", process.cwd(), "VITE_");
  const missing = [
    "VITE_GTM_ID",
    "VITE_ADS_WHATSAPP_SEND_TO",
    "VITE_ADS_PHONE_SEND_TO",
  ].filter((key) => !ads[key]?.trim());
  if (missing.length)
    throw new Error(`Missing public Ads configuration: ${missing.join(", ")}`);
}

export function siteConfig(commercialPaths = publishedCommercialPaths) {
  const paths = [...h1Paths, ...commercialPaths];
  const canonicals = paths.map(canonicalUrl);

  return defineConfig({
    site: siteOrigin,
    output: "static",
    outDir: process.env.NANDOGP_E2E_BUILD === "1" ? "./.astro-e2e" : "./dist",
    trailingSlash: "ignore",
    build: { format: "file" },
    integrations: [
      react(),
      {
        name: "validate-published-paths",
        hooks: {
          "astro:build:done": ({ pages }) => validateBuiltPaths(paths, pages),
        },
      },
      sitemap({
        customPages: canonicals,
        filter: (url) => canonicals.includes(url),
      }),
    ],
    vite: { plugins: [tailwind()] },
  });
}

export default siteConfig();
