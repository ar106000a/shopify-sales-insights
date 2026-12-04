import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "csv-parse/sync";
import type { OrderLine } from "@/types/analytics";

let cachedRows: OrderLine[] | undefined;

export function getOrderLines(): OrderLine[] {
  if (cachedRows) return cachedRows;

  const csv = readFileSync(join(process.cwd(), "dataset.csv"), "utf8");
  const records = parse(csv, { columns: true, skip_empty_lines: true, trim: true }) as Record<string, string>[];

  cachedRows = records.map((row) => ({
    order_id: row.order_id,
    line_item_id: row.line_item_id,
    order_date: row.order_date,
    customer_id: row.customer_id,
    is_repeat_customer: row.is_repeat_customer === "true",
    product_id: row.product_id,
    product_title: row.product_title,
    product_category: row.product_category,
    variant: row.variant,
    quantity: Number(row.quantity),
    unit_price: Number(row.unit_price),
    discount_amount: Number(row.discount_amount),
    line_total: Number(row.line_total),
    sales_channel: row.sales_channel,
    fulfillment_status: row.fulfillment_status,
    returned: row.returned === "true",
    return_date: row.return_date || null,
    return_reason: row.return_reason || null,
    refund_amount: row.refund_amount === "" ? null : Number(row.refund_amount),
  }));

  return cachedRows;
}
