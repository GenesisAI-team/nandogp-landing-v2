import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  workers: 2,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://127.0.0.1:4176",
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    },
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 960 },
      },
    },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: [
    {
      command:
        "pnpm build && pnpm preview --host 127.0.0.1 --port 4176 --ignore-lock",
      url: "http://127.0.0.1:4176",
      env: {
        NANDOGP_E2E_BUILD: "1",
        VITE_GTM_ID: "GTM-TEST",
        VITE_ADS_PHONE_SEND_TO: "AW-TEST/phone",
        VITE_ADS_WHATSAPP_SEND_TO: "AW-TEST/whatsapp",
        PUBLIC_ROLLBAR_ENABLED: "false",
      },
    },
    {
      command:
        "pnpm build --config tests/fixtures/astro.config.mjs && pnpm exec vite preview --config tests/fixtures/vite-preview.config.ts --host 127.0.0.1 --port 4178 --strictPort --bypass-lock",
      url: "http://127.0.0.1:4178",
      env: {
        VERCEL_ENV: "preview",
        VITE_GTM_ID: "",
        VITE_ADS_PHONE_SEND_TO: "",
        VITE_ADS_WHATSAPP_SEND_TO: "",
        PUBLIC_ROLLBAR_ENABLED: "false",
      },
    },
  ],
});
