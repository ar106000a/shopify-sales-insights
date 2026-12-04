# Shopify Sales Insights

A Next.js + TypeScript starter for a live analystics dashboard that helps Shopify store owners answer sales questions with deterministic metric functions and chart-ready results.

## Overview

- Next.js App Router and TypeScript.
- Sample Shopify order history stored at `dataset.csv`.
- Natural-language date-range normalization in `lib/date-normalizer.ts`.
- One exported function per metric; each metric accepts `startDate` and `endDate`.
- Return metrics use the **return date**, not the original order date.
- A starter dashboard demonstrates the dataset and core sales KPIs.

## Dataset

`dataset.csv` contains the supplied **Store Order History, May to October 2025** export.

- 28 line-item rows.
- 19 columns.
- Monetary values are treated as USD because the supplied file does not include a currency field.
- The dataset is line-item based. Order-level counts therefore use distinct `order_id` values rather than counting rows.

### Important fields

| Field | Meaning |
|---|---|
| `order_date` | Date the order was placed |
| `order_id` | Order identifier; multiple line items can share one order |
| `quantity` | Units in the line item |
| `line_total` | Line-item sales after the recorded discount (gross sales are derived from `unit_price × quantity`) |
| `discount_amount` | Discount amount for the line item |
| `returned` | Whether the line item was returned |
| `return_date` | Date the return occurred |
| `refund_amount` | Refund amount associated with the returned line item |

## Date-range rules

All ranges are **inclusive** at both ends. Dates are normalized to date-only UTC values to avoid time-of-day boundary drift. The reference date defaults to the current date, and can be injected for deterministic tests.

### Required business rules

1. **Last week**: exclude today. The range starts seven calendar days before today and ends yesterday. This is a rolling seven-day window, not the previous Monday-to-Sunday calendar week.
2. **This month**: start at the most recent occurrence of the first day of the current month and end today, inclusive.
3. **Returns in a range**: include a returned line item only when its `return_date` falls inside the selected range. Do not filter returns by `order_date`.

### Additional supported phrases

| Phrase | Normalized range |
|---|---|
| `today` | Today through today |
| `yesterday` | Yesterday through yesterday |
| `last 7 days` | Same behavior as `last week`; excludes today |
| `this week` | Monday of the current week through today |
| `last 30 days` | Today and the previous 29 calendar days |
| `last month` | First through last day of the previous calendar month |
| `this year` | January 1 through today |
| `YYYY-MM-DD` | The specified date |
| `YYYY-MM-DD to YYYY-MM-DD` | The specified inclusive range |

Unsupported natural-language phrases throw an error instead of silently guessing. Extend the normalizer only when a new phrase has a defined business meaning.

## Metric definitions

All order/sales/customer metrics filter rows by `order_date`. Return/refund metrics filter rows by `return_date`.

| Function | Definition |
|---|---|
| `getGrossSales(startDate, endDate)` | Sum of `unit_price × quantity` before discounts for orders placed in range |
| `getDiscounts(startDate, endDate)` | Sum of `discount_amount` for orders placed in range |
| `getRefunds(startDate, endDate)` | Sum of `refund_amount` for returns dated in range |
| `getNetSales(startDate, endDate)` | Gross sales minus discounts on orders placed in range and refunds issued for returns dated in range |
| `getOrderCount(startDate, endDate)` | Count of distinct `order_id` values for orders placed in range |
| `getUnitsSold(startDate, endDate)` | Sum of `quantity` for orders placed in range |
| `getAverageOrderValue(startDate, endDate)` | Sum of `line_total` divided by distinct order count; zero when there are no orders |
| `getUniqueCustomers(startDate, endDate)` | Count of distinct `customer_id` values for orders placed in range |
| `getRepeatCustomerOrders(startDate, endDate)` | Count of distinct orders with `is_repeat_customer = true` |
| `getReturnCount(startDate, endDate)` | Count of returned line items whose `return_date` is in range |
| `getReturnedUnits(startDate, endDate)` | Sum of `quantity` for returned line items whose `return_date` is in range |

**Interpretation note:** `getNetSales` subtracts discounts on orders placed in the selected period and refunds whose return dates fall in that period. Since the order and return event dates can differ, this is a period activity view, not a cohort-based lifetime net-sales calculation.

## Usage

```ts
import { normalizeDateRange } from "@/lib/date-normalizer";
import {
  getGrossSales,
  getOrderCount,
  getReturnCount,
} from "@/lib/metrics";

const { startDate, endDate } = normalizeDateRange("last week");

const sales = getGrossSales(startDate, endDate);
const orders = getOrderCount(startDate, endDate);
const returns = getReturnCount(startDate, endDate);
```

Every metric function takes exactly two date arguments. Pass either `Date` objects or `YYYY-MM-DD` strings.

## Project structure

```text
app/                    Next.js App Router pages and global styles
components/             Reusable UI components (reserved for dashboard expansion)
lib/date-normalizer.ts  Natural-language date range normalization
lib/date-utils.ts       Date-only parsing and inclusive comparisons
lib/data.ts             CSV loading and typed row conversion
lib/metrics/            Independent metric functions
tests/                  Unit tests for date normalization
types/                  Shared TypeScript types
dataset.csv             Supplied Shopify order history
```

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Design decisions and limitations

- The sample data is loaded server-side from the repository CSV; it is not sent to the browser as a raw file.
- Metric functions are deterministic for a given dataset and date range.
- The sample dataset covers May–October 2025. A query outside that period correctly returns zero for the current fixture.
- The dashboard is a starter visualization, not yet a Shopify OAuth integration or a live Shopify data sync.
- The current normalizer supports explicit date phrases listed above; it does not attempt fuzzy AI interpretation.
- Metric functions are synchronous because the sample CSV is local. Replace the data-access layer with an async Shopify/database repository when connecting a real store.
