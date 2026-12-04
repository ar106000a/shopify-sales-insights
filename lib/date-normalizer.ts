import { formatDate, parseDate } from "./date-utils";
import type { DateRange } from "@/types/analytics";

export type NaturalDateRange =
  | "today"
  | "yesterday"
  | "last week"
  | "this week"
  | "last 7 days"
  | "last 30 days"
  | "this month"
  | "last month"
  | "this year";

function startOfWeekMonday(date: Date): Date {
  const day = date.getUTCDay();
  const offset = day === 0 ? 6 : day - 1;
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() - offset));
}

/**
 * Convert supported natural-language ranges to inclusive UTC date-only boundaries.
 * `referenceDate` is injectable so behavior is deterministic in tests.
 */
export function normalizeDateRange(
  phrase: string,
  referenceDate: Date = new Date(),
): DateRange {
  const today = parseDate(referenceDate);
  const key = phrase.trim().toLowerCase().replace(/\s+/g, " ");
  const dayBefore = (days: number) =>
    new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - days));

  let startDate: Date;
  let endDate: Date = today;

  switch (key) {
    case "today":
      startDate = today;
      break;
    case "yesterday":
      startDate = endDate = dayBefore(1);
      break;
    case "last week":
    case "last 7 days":
      // Per product rule: exclude today; include yesterday and the six days before it.
      startDate = dayBefore(7);
      endDate = dayBefore(1);
      break;
    case "this week":
      startDate = startOfWeekMonday(today);
      break;
    case "last 30 days":
      startDate = dayBefore(29);
      break;
    case "this month":
      // From the most recent first day of the month through today, inclusive.
      startDate = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 1));
      break;
    case "last month":
      startDate = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() - 1, 1));
      endDate = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 0));
      break;
    case "this year":
      startDate = new Date(Date.UTC(today.getUTCFullYear(), 0, 1));
      break;
    default: {
      // Also accept explicit ISO date or ISO date range: YYYY-MM-DD or YYYY-MM-DD to YYYY-MM-DD.
      const rangeMatch = /^(\d{4}-\d{2}-\d{2})\s+(?:to|through|until)\s+(\d{4}-\d{2}-\d{2})$/.exec(key);
      if (rangeMatch) {
        startDate = parseDate(rangeMatch[1]);
        endDate = parseDate(rangeMatch[2]);
      } else if (/^\d{4}-\d{2}-\d{2}$/.test(key)) {
        startDate = endDate = parseDate(key);
      } else {
        throw new Error(`Unsupported date range: "${phrase}"`);
      }
    }
  }

  if (startDate > endDate) throw new Error("Start date must be on or before end date");
  return { startDate, endDate };
}

export function normalizeDateRangeToStrings(
  phrase: string,
  referenceDate: Date = new Date(),
): { startDate: string; endDate: string } {
  const range = normalizeDateRange(phrase, referenceDate);
  return { startDate: formatDate(range.startDate), endDate: formatDate(range.endDate) };
}
