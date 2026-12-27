export interface CatalogSpecs {
  range?: string;
  charging?: string;
  drive?: string;
  seats?: string;
}

/**
 * One spec list for the home picker, model cards, and detail pages.
 * Values come from the existing per-model highlights. A missing field is hidden.
 */
export const modelCatalog: Record<string, CatalogSpecs> = {
  gx: {
    range: "Up to 1,585 km (CLTC, REEV)",
    charging: "800 V, 5C fast charging",
    drive: "AWD",
    seats: "6 seats",
  },
  g7: {
    range: "Up to 702 km (CLTC)",
    charging: "800 V, 5C fast charging",
    drive: "RWD",
    seats: "5 seats",
  },
  g9l: {
    range: "650 km",
    charging: "10 to 80% in 20 min",
    drive: "AWD",
  },
  l03: {
    range: "520 km",
    charging: "Fast DC",
    drive: "RWD",
  },
  x9: {
    range: "580 km",
    drive: "AWD",
    seats: "6 to 7 seats",
  },
  "p7-plus": {
    range: "620 km",
    charging: "Fast DC",
    drive: "RWD",
  },
  g9: {
    range: "640 km",
    charging: "Fast DC",
    drive: "AWD",
  },
  g6: {
    range: "570 km",
    charging: "Fast DC",
    drive: "RWD or AWD",
  },
  p7: {
    range: "600 km",
    charging: "Fast DC",
    drive: "RWD",
  },
};

const PLACEHOLDER = /see brochure|generous/i;

export function isRealSpec(value: string | undefined): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && !PLACEHOLDER.test(trimmed);
}

/** Range, charging, drive, then seats — a row is omitted when there is no real value. */
export function catalogSpecRows(specs: CatalogSpecs | undefined): {
  label: string;
  value: string;
}[] {
  if (!specs) return [];
  const rows = [
    { label: "Range", value: specs.range },
    { label: "Charging", value: specs.charging },
    { label: "Drive", value: specs.drive },
    { label: "Seating", value: specs.seats },
  ];
  return rows.filter((row): row is { label: string; value: string } =>
    isRealSpec(row.value),
  );
}
