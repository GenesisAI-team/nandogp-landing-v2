import application from "./stryker.application.conf.mjs";

export default {
  ...application,
  mutate: ["src/infrastructure/**/*.ts", "src/lib/googleAds.ts"],
  thresholds: { high: 90, low: 80, break: 80 },
  jsonReporter: { fileName: "reports/mutation/infrastructure.json" },
  htmlReporter: { fileName: "reports/mutation/infrastructure.html" },
};
