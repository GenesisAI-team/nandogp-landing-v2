interface EditorialDelivery {
  source: {
    author: string;
    reference: string;
    usageRights: string;
    geographicReference?: string;
  };
  approvalReference: string;
  classification: string;
  focal: readonly [number, number];
  alt: string;
}

export function deliveryProblems(
  id: string,
  delivery: EditorialDelivery,
  decorative = false,
) {
  const { source, approvalReference, classification, focal, alt } = delivery;
  const problems: string[] = [];
  if (!source.author.trim() || !source.reference.trim())
    problems.push("source missing");
  if (!source.usageRights.trim()) problems.push("license missing");
  if (/^[LN]/.test(id) && !source.geographicReference?.trim()) {
    problems.push("geographic reference missing");
  }
  if (!approvalReference.trim()) problems.push("approval missing");
  if (!decorative && !alt.trim()) problems.push("alt missing");
  if (!focal.every((coordinate) => coordinate >= 0 && coordinate <= 1)) {
    problems.push("focal invalid");
  }
  if (
    classification !== "real" &&
    (classification !== "ilustrativa" || id.startsWith("F"))
  ) {
    problems.push("classification invalid");
  }
  return problems;
}

export function variantState(
  variants: readonly unknown[],
  usableCount: number,
) {
  if (usableCount === 0) return "export missing";
  if (usableCount < variants.length) return "exports incomplete";
}
