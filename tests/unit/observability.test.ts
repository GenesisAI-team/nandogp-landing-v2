import { describe, expect, it, vi } from "vitest";
import type Rollbar from "rollbar";
import {
  createObservability,
  readMonitoringConfig,
} from "../../src/application/observability";
import { createRollbarReporter } from "../../src/infrastructure/rollbar";

describe("monitoring", () => {
  it.each([
    {},
    { enabled: "true" },
    {
      enabled: "false",
      token: "client",
      environment: "preview",
      version: "abc",
    },
    { enabled: "true", token: " ", environment: "preview", version: "abc" },
    { enabled: "true", token: "client", environment: "other", version: "abc" },
    { enabled: "true", token: "client", environment: "preview", version: " " },
  ])(
    "requires explicit opt-in, environment, browser token and version (%j)",
    (input) => {
      expect(readMonitoringConfig(input)).toEqual({
        ok: false,
        error: "disabled-or-incomplete",
      });
    },
  );

  it.each(["development", "preview", "production"])(
    "normalizes valid %s configuration",
    (environment) => {
      expect(
        readMonitoringConfig({
          enabled: "true",
          token: " client ",
          environment,
          version: " abc ",
        }),
      ).toEqual({
        ok: true,
        value: { token: "client", environment, version: "abc" },
      });
    },
  );

  it("deduplicates initialization and logs only the controlled event", () => {
    const log = vi.fn();
    const report = vi.fn();
    const create = vi.fn(() => ({ report }));
    const monitor = createObservability(create, log);
    const input = {
      enabled: "true",
      token: "client",
      environment: "preview",
      version: "abc",
    };
    monitor.initialize({});
    expect(create).not.toHaveBeenCalled();
    monitor.initialize(input);
    monitor.initialize(input);
    monitor.report("island-render-failed");
    expect(create).toHaveBeenCalledExactlyOnceWith({
      token: "client",
      environment: "preview",
      version: "abc",
    });
    expect(log).toHaveBeenCalledExactlyOnceWith({
      level: "error",
      code: "island-render-failed",
    });
    expect(report).toHaveBeenCalledExactlyOnceWith("island-render-failed");
  });

  it("logs without config and contains initialization and transport errors", () => {
    const log = vi.fn();
    const create = vi
      .fn()
      .mockImplementationOnce(() => {
        throw new Error("private");
      })
      .mockReturnValue({
        report() {
          throw new Error("private");
        },
      });
    const monitor = createObservability(create, log);
    const input = {
      enabled: "true",
      token: "client",
      environment: "preview",
      version: "abc",
    };
    monitor.report("island-render-failed");
    monitor.initialize(input);
    monitor.initialize(input);
    monitor.report("island-render-failed");
    expect(log.mock.calls).toEqual([
      [{ level: "error", code: "island-render-failed" }],
      [{ level: "error", code: "monitoring-init-failed" }],
      [{ level: "error", code: "island-render-failed" }],
      [{ level: "error", code: "monitoring-report-failed" }],
    ]);
  });

  it("configures the browser SDK and strips raw event and request data", () => {
    const error = vi.fn();
    const makeSdk = vi.fn((_config: unknown) => ({ error }));
    const reporter = createRollbarReporter(
      { token: "client", environment: "preview", version: "abc" },
      makeSdk,
    );
    reporter.report("island-render-failed");
    expect(error).toHaveBeenCalledExactlyOnceWith("island-render-failed");
    const config = makeSdk.mock.calls[0][0] as Rollbar.Configuration;
    expect(config).toMatchObject({
      accessToken: "client",
      environment: "preview",
      captureUncaught: false,
      captureUnhandledRejections: false,
      autoInstrument: false,
      captureIp: false,
      payload: { client: { javascript: { code_version: "abc" } } },
    });
    for (const [original, message] of [
      ["island-render-failed", "island-render-failed"],
      ["private", "browser-error"],
      ["unhandled-rejection", "unhandled-rejection"],
    ]) {
      const data = {
        body: { message: { body: original } },
        request: { url: "secret" },
        person: { email: "secret" },
        environment: "preview",
        level: "error",
        timestamp: 123,
        platform: "browser",
        uuid: "event-id",
        notifier: { name: "rollbar", version: "4" },
      };
      config.transform?.(data, {});
      expect(data).toEqual({
        environment: "preview",
        level: "error",
        timestamp: 123,
        platform: "browser",
        uuid: "event-id",
        notifier: { name: "rollbar", version: "4" },
        body: { message: { body: message } },
        client: { javascript: { code_version: "abc" } },
      });
    }
    const data: Record<string, unknown> = { environment: "preview" };
    config.transform?.(data, {});
    expect(data.body).toEqual({ message: { body: "browser-error" } });
    const emptyBody = { body: {}, environment: "preview" };
    config.transform?.(emptyBody, {});
    expect(emptyBody.body).toEqual({ message: { body: "browser-error" } });
  });
});
