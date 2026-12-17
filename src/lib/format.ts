const randFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

/** Rand with thousands commas and no decimals: R1,234,567. Negative values read −R1,234. */
export function formatRand(value: number): string {
  const rounded = Math.round(value);
  const digits = randFormatter.format(Math.abs(rounded));
  return rounded < 0 ? `−R${digits}` : `R${digits}`;
}

/** Digits with thousands commas, for showing inside an input that already has an "R" prefix. */
export function formatDigits(value: number): string {
  return randFormatter.format(Math.round(value));
}

/** Reads a typed amount like "80,000,000" or "R 80 000 000". Returns NaN when there are no digits. */
export function parseDigits(text: string): number {
  const digits = text.replace(/[^\d]/g, "");
  return digits ? Number(digits) : Number.NaN;
}

export function formatPercent(value: number): string {
  return `${Number.isInteger(value) ? value : value.toFixed(1)}%`;
}
