import { getRowsForReturnPeriod } from "./shared";

export function getReturnCount(startDate: Date | string, endDate: Date | string): number {
  return getRowsForReturnPeriod(startDate, endDate).length;
}

export function getReturnedUnits(startDate: Date | string, endDate: Date | string): number {
  return getRowsForReturnPeriod(startDate, endDate).reduce((sum, row) => sum + row.quantity, 0);
}
