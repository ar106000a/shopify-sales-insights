import { getRowsForOrderPeriod } from "./shared";

export function getOrderCount(startDate: Date | string, endDate: Date | string): number {
  return new Set(getRowsForOrderPeriod(startDate, endDate).map((row) => row.order_id)).size;
}

export function getUnitsSold(startDate: Date | string, endDate: Date | string): number {
  return getRowsForOrderPeriod(startDate, endDate).reduce((sum, row) => sum + row.quantity, 0);
}

export function getAverageOrderValue(startDate: Date | string, endDate: Date | string): number {
  const rows = getRowsForOrderPeriod(startDate, endDate);
  const orders = new Set(rows.map((row) => row.order_id)).size;
  return orders === 0 ? 0 : rows.reduce((sum, row) => sum + row.line_total, 0) / orders;
}
