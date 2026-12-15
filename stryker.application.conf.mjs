export default {
  testRunner: "vitest",
  plugins: ["@stryker-mutator/vitest-runner"],
  coverageAnalysis: "perTest",
  mutate: ["src/application/**/*.ts"],
  thresholds: { high: 100, low: 90, break: 90 },
  reporters: ["clear-text", "json", "html"],
  jsonReporter: { fileName: "reports/mutation/application.json" },
  htmlReporter: { fileName: "reports/mutation/application.html" },
};
