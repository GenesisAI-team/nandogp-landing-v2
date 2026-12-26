import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    include: ["tests/unit/**/*.test.{ts,tsx}"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "json-summary"],
      include: [
        "src/application/**/*.ts",
        "src/config/sitePaths.ts",
        "src/infrastructure/**/*.ts",
        "src/lib/googleAds.ts",
        "src/presentation/IslandBoundary.tsx",
        "src/presentation/visualSlots.ts",
      ],
      thresholds: {
        "src/config/sitePaths.ts": {
          lines: 100,
          statements: 100,
          branches: 100,
          functions: 100,
        },
        "src/application/**": {
          lines: 100,
          statements: 100,
          branches: 100,
          functions: 100,
        },
        "src/infrastructure/**": {
          lines: 80,
          statements: 80,
          branches: 80,
          functions: 80,
        },
        "src/lib/**": {
          lines: 80,
          statements: 80,
          branches: 80,
          functions: 80,
        },
        "src/presentation/**": {
          lines: 80,
          statements: 80,
          branches: 80,
          functions: 80,
        },
      },
    },
  },
});
