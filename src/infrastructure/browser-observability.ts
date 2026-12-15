import { createObservability } from "../application/observability";
import type { MonitoringConfig } from "../application/observability";

export const observability = createObservability(
  (config: MonitoringConfig) => {
    const reporter = Promise.all([import("rollbar"), import("./rollbar")]).then(
      ([{ default: Rollbar }, { createRollbarReporter }]) =>
        createRollbarReporter(config, (options) => new Rollbar(options)),
    );
    void reporter.catch(() =>
      console.error({ level: "error", code: "monitoring-init-failed" }),
    );
    return {
      report(code) {
        void reporter.then(
          (adapter) => {
            try {
              adapter.report(code);
            } catch {
              console.error({
                level: "error",
                code: "monitoring-report-failed",
              });
            }
          },
          () => {},
        );
      },
    };
  },
  (entry) => console.error(entry),
);
