import { getRowsForOrderPeriod } from "./shared";

export function getUniqueCustomers(startDate: Date | string, endDate: Date | string): number {
  return new Set(getRowsForOrderPeriod(startDate, endDate).map((row) => row.customer_id)).size;
}

export function getRepeatCustomerOrders(startDate: Date | string, endDate: Date | string): number {
  const repeatRows = getRowsForOrderPeriod(startDate, endDate).filter((row) => row.is_repeat_customer);
  return new Set(repeatRows.map((row) => row.order_id)).size;
}
