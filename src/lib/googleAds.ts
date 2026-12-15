declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function captureContactClick(labels: {
  phone?: string;
  whatsapp?: string;
}) {
  return ({ target }: MouseEvent) => {
    if (!(target instanceof Element)) return;
    const channel = target
      .closest("a[data-contact]")
      ?.getAttribute("data-contact");
    if (channel !== "phone" && channel !== "whatsapp") return;

    const sendTo = labels[channel]?.trim();
    if (!sendTo || typeof window.gtag !== "function") return;

    try {
      window.gtag("event", "conversion", { send_to: sendTo });
    } catch {
      // Keep the native link usable when measurement fails.
    }
  };
}
