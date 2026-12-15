// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import IslandBoundary from "../../src/presentation/IslandBoundary";
import { observability } from "../../src/infrastructure/browser-observability";

vi.mock("../../src/infrastructure/browser-observability", () => ({
  observability: { report: vi.fn() },
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("keeps hydrated content when the island renders", () => {
  render(
    <IslandBoundary>
      <p>Contenido</p>
    </IslandBoundary>,
  );
  expect(screen.getByText("Contenido")).toBeTruthy();
});

it("renders a native contact link and reports a controlled code if the island throws", () => {
  const reactError = vi.spyOn(console, "error").mockImplementation(() => {});
  function FailedIsland(): never {
    throw new Error("private");
  }
  render(
    <IslandBoundary>
      <FailedIsland />
    </IslandBoundary>,
  );
  expect(screen.getByRole("alert")).toBeTruthy();
  expect(screen.getByRole("link").getAttribute("href")).toBe(
    "tel:+34605474930",
  );
  expect(observability.report).toHaveBeenCalledExactlyOnceWith(
    "island-render-failed",
  );
  expect(reactError).toHaveBeenCalled();
});
