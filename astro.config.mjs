import process from "node:process";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwind from "@tailwindcss/vite";
import { loadEnv } from "vite";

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

export default defineConfig({
  site: "https://www.transportesnandogp.com",
  output: "static",
  outDir: process.env.NANDOGP_E2E_BUILD === "1" ? "./.astro-e2e" : "./dist",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [react(), sitemap()],
  vite: { plugins: [tailwind()] },
});
