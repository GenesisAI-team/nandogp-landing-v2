// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { captureContactClick } from "../../src/lib/googleAds";

afterEach(() => vi.unstubAllGlobals());

it("emits one event for a nested click on each genuine contact link", () => {
  const gtag = vi.fn();
  vi.stubGlobal("gtag", gtag);
  const capture = captureContactClick({
    phone: " AW-test/phone ",
    whatsapp: "AW-test/whatsapp",
  });
  for (const [channel, href] of [
    ["phone", "tel:+34605474930"],
    ["whatsapp", "https://wa.me/34605474930"],
  ]) {
    document.body.innerHTML = `<a href="${href}" data-contact="${channel}"><span>CTA</span></a>`;
    const span = document.querySelector("span")!;
    capture({ target: span } as unknown as MouseEvent);
  }
  expect(gtag.mock.calls).toEqual([
    ["event", "conversion", { send_to: "AW-test/phone" }],
    ["event", "conversion", { send_to: "AW-test/whatsapp" }],
  ]);
});

it("keeps unrelated, missing or failed measurement out of contact navigation", () => {
  const gtag = vi.fn(() => {
    throw new Error("network");
  });
  vi.stubGlobal("gtag", gtag);
  document.body.innerHTML =
    '<a data-contact="toString">Other</a><a data-contact="phone">Phone</a>';
  const [other, phone] = document.querySelectorAll("a");
  const click = (target: EventTarget | null) => ({ target }) as MouseEvent;
  expect(() =>
    captureContactClick({ phone: "label", whatsapp: "" })(click(phone)),
  ).not.toThrow();
  captureContactClick({ phone: " ", whatsapp: "" })(click(phone));
  captureContactClick({ phone: "", whatsapp: "" })(click(other));
  captureContactClick({ phone: "", whatsapp: "" })(click(null));
  vi.stubGlobal("gtag", undefined);
  captureContactClick({ phone: "label", whatsapp: "" })(click(phone));
  expect(gtag).toHaveBeenCalledTimes(1);
});

it("ignores non-contact elements and labels omitted from configuration", () => {
  const gtag = vi.fn();
  vi.stubGlobal("gtag", gtag);
  document.body.innerHTML =
    '<a data-contact="whatsapp">WhatsApp</a><button>Other</button>';
  const capture = captureContactClick({ phone: "AW-test/phone" });
  capture({ target: document.querySelector("a") } as unknown as MouseEvent);
  capture({
    target: document.querySelector("button"),
  } as unknown as MouseEvent);
  expect(gtag).not.toHaveBeenCalled();
});
