import { afterEach, expect, it, vi } from "vitest";

const sdk = vi.hoisted(() => ({ constructed: vi.fn(), error: vi.fn() }));
vi.mock("rollbar", () => ({
  default: class {
    constructor(options: unknown) {
      sdk.constructed(options);
    }
    error = sdk.error;
  },
}));

afterEach(() => {
  vi.resetModules();
  vi.resetAllMocks();
  vi.restoreAllMocks();
});

const input = {
  enabled: "true",
  token: "client",
  environment: "preview",
  version: "commit",
};

it("loads the SDK once after opt-in and ignores duplicate initialization", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  const { observability } =
    await import("../../src/infrastructure/browser-observability");
  observability.initialize({ enabled: "false" });
  observability.report("browser-error");
  expect(sdk.constructed).not.toHaveBeenCalled();
  observability.initialize(input);
  observability.initialize(input);
  observability.report("unhandled-rejection");
  await vi.waitFor(() =>
    expect(sdk.error).toHaveBeenCalledExactlyOnceWith("unhandled-rejection"),
  );
  expect(sdk.constructed).toHaveBeenCalledTimes(1);
});

it("logs only typed codes if the SDK cannot initialize", async () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  sdk.constructed.mockImplementation(() => {
    throw new Error("private");
  });
  const { observability } =
    await import("../../src/infrastructure/browser-observability");
  observability.initialize(input);
  observability.report("browser-error");
  await vi.waitFor(() =>
    expect(log).toHaveBeenCalledWith({
      level: "error",
      code: "monitoring-init-failed",
    }),
  );
  expect(log.mock.calls).toEqual([
    [{ level: "error", code: "browser-error" }],
    [{ level: "error", code: "monitoring-init-failed" }],
  ]);
  expect(sdk.error).not.toHaveBeenCalled();
});

it("contains SDK report failures", async () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  sdk.error.mockImplementation(() => {
    throw new Error("private");
  });
  const { observability } =
    await import("../../src/infrastructure/browser-observability");
  observability.initialize(input);
  observability.report("browser-error");
  await vi.waitFor(() =>
    expect(log).toHaveBeenCalledWith({
      level: "error",
      code: "monitoring-report-failed",
    }),
  );
});
