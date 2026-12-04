import { getRowsForOrderPeriod, getRowsForReturnPeriod } from "./shared";

/** Sum of unit_price × quantity before discounts for orders placed in the inclusive date range. */
export function getGrossSales(startDate: Date | string, endDate: Date | string): number {
  return getRowsForOrderPeriod(startDate, endDate).reduce((sum, row) => sum + row.unit_price * row.quantity, 0);
}

/** Sum of discounts recorded on line items for orders placed in the range. */
export function getDiscounts(startDate: Date | string, endDate: Date | string): number {
  return getRowsForOrderPeriod(startDate, endDate).reduce((sum, row) => sum + row.discount_amount, 0);
}

/** Sum of refund_amount for returns whose return_date falls in the range. */
export function getRefunds(startDate: Date | string, endDate: Date | string): number {
  return getRowsForReturnPeriod(startDate, endDate).reduce((sum, row) => sum + (row.refund_amount ?? 0), 0);
}

/** Gross sales less discounts on orders and refunds issued during the selected period. */
export function getNetSales(startDate: Date | string, endDate: Date | string): number {
  return getGrossSales(startDate, endDate) - getDiscounts(startDate, endDate) - getRefunds(startDate, endDate);
}
