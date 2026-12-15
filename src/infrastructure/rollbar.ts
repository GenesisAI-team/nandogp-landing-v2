import type Rollbar from "rollbar";
import type {
  ErrorReporter,
  MonitoringConfig,
} from "../application/observability";

type Sdk = Pick<Rollbar, "error">;

export function createRollbarReporter(
  config: MonitoringConfig,
  makeSdk: (configuration: Rollbar.Configuration) => Sdk,
): ErrorReporter {
  const client = { javascript: { code_version: config.version } };
  const sdk = makeSdk({
    accessToken: config.token,
    environment: config.environment,
    captureUncaught: false,
    captureUnhandledRejections: false,
    autoInstrument: false,
    captureIp: false,
    payload: { client },
    transform(data) {
      const body = data.body as { message?: { body?: unknown } } | undefined;
      const code = body?.message?.body;
      const message =
        code === "island-render-failed" || code === "unhandled-rejection"
          ? code
          : "browser-error";
      for (const key of Object.keys(data)) {
        if (
          key !== "environment" &&
          key !== "level" &&
          key !== "timestamp" &&
          key !== "platform" &&
          key !== "uuid" &&
          key !== "notifier"
        ) {
          delete data[key];
        }
      }
      data.body = { message: { body: message } };
      data.client = client;
    },
  });
  return {
    report: (code) => {
      sdk.error(code);
    },
  };
}
