import { getOrderLines } from "@/lib/data";
import { parseDate } from "@/lib/date-utils";
import type { OrderLine } from "@/types/analytics";

export function getRowsForOrderPeriod(startDate: Date | string, endDate: Date | string): OrderLine[] {
  const start = parseDate(startDate);
  const end = parseDate(endDate);
  if (start > end) throw new Error("Start date must be on or before end date");
  return getOrderLines().filter((row) => {
    const date = parseDate(row.order_date);
    return date >= start && date <= end;
  });
}

export function getRowsForReturnPeriod(startDate: Date | string, endDate: Date | string): OrderLine[] {
  const start = parseDate(startDate);
  const end = parseDate(endDate);
  if (start > end) throw new Error("Start date must be on or before end date");
  return getOrderLines().filter((row) => {
    if (!row.returned || !row.return_date) return false;
    const date = parseDate(row.return_date);
    return date >= start && date <= end;
  });
}
