export type ErrorCode =
  "island-render-failed" | "browser-error" | "unhandled-rejection";
type LogCode =
  ErrorCode | "monitoring-init-failed" | "monitoring-report-failed";
type Environment = "development" | "preview" | "production";

export interface MonitoringConfig {
  token: string;
  environment: Environment;
  version: string;
}

interface MonitoringInput {
  enabled?: string;
  token?: string;
  environment?: string;
  version?: string;
}

export interface ErrorReporter {
  report(code: ErrorCode): void;
}

type ConfigResult =
  | { ok: true; value: MonitoringConfig }
  | { ok: false; error: "disabled-or-incomplete" };

export function readMonitoringConfig(input: MonitoringInput): ConfigResult {
  const { enabled, environment } = input;
  const token = input.token?.trim();
  const version = input.version?.trim();
  if (
    enabled !== "true" ||
    !token ||
    !version ||
    (environment !== "development" &&
      environment !== "preview" &&
      environment !== "production")
  ) {
    return { ok: false, error: "disabled-or-incomplete" };
  }
  return { ok: true, value: { token, environment, version } };
}

export function createObservability(
  createReporter: (config: MonitoringConfig) => ErrorReporter,
  log: (entry: { level: "error"; code: LogCode }) => void,
) {
  let reporter: ErrorReporter | undefined;

  return {
    initialize(input: MonitoringInput) {
      if (reporter) return;
      const config = readMonitoringConfig(input);
      if (!config.ok) return;

      try {
        reporter = createReporter(config.value);
      } catch {
        log({ level: "error", code: "monitoring-init-failed" });
      }
    },

    report(code: ErrorCode) {
      log({ level: "error", code });
      try {
        reporter?.report(code);
      } catch {
        log({ level: "error", code: "monitoring-report-failed" });
      }
    },
  };
}
