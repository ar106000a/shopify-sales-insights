/** Parse a date-only value as UTC midnight to avoid timezone boundary drift. */
export function parseDate(value: Date | string): Date {
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) throw new Error("Invalid date");
    return new Date(Date.UTC(value.getFullYear(), value.getMonth(), value.getDate()));
  }

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (match) {
    const parsed = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
    if (
      parsed.getUTCFullYear() !== Number(match[1]) ||
      parsed.getUTCMonth() !== Number(match[2]) - 1 ||
      parsed.getUTCDate() !== Number(match[3])
    ) throw new Error(`Invalid date: ${value}`);
    return parsed;
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) throw new Error(`Invalid date: ${value}`);
  return new Date(Date.UTC(parsed.getUTCFullYear(), parsed.getUTCMonth(), parsed.getUTCDate()));
}

export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function isWithinInclusiveRange(
  value: string | null | undefined,
  startDate: Date,
  endDate: Date,
): boolean {
  if (!value) return false;
  const date = parseDate(value);
  return date >= startDate && date <= endDate;
}
