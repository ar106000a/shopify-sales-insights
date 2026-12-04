Build a Shopify sales analytics dashboard with Next.js and TypeScript. It should help store owners answer sales questions with chart-ready data. Use the supplied Store Order History, May to October 2025, in `dataset.csv`.

## Date ranges

Implement a natural-language date-range normalizer. Use inclusive date-only UTC ranges, default the reference date to today, and allow the reference date to be injected for deterministic tests.

- `last week` and `last 7 days`: the seven calendar days ending yesterday; exclude today.
- `this month`: the first day of the current month through today, inclusive.
- `returns in a range`: filter by `return_date`, not `order_date`.
- Also support `today`, `yesterday`, `this week` (Monday through today), `last 30 days` (today and the previous 29 days), `last month`, `this year`, `YYYY-MM-DD`, and `YYYY-MM-DD to YYYY-MM-DD`.
- Throw an error for unsupported phrases rather than guessing.

## Metrics

Export one function per metric from `lib/metrics`. Every function takes exactly `startDate` and `endDate` (each a `Date` or `YYYY-MM-DD` string); date bounds are inclusive. Filter order, sales, and customer metrics by `order_date`; filter return and refund metrics by `return_date`.

- `getGrossSales`: sum `unit_price × quantity` before discounts for orders placed in range.
- `getDiscounts`: sum `discount_amount` for orders placed in range.
- `getRefunds`: sum `refund_amount` for returns dated in range.
- `getNetSales`: gross sales minus discounts on orders placed in range and refunds for returns dated in range.
- `getOrderCount`: count distinct `order_id` values for orders placed in range, not line-item rows.
- `getUnitsSold`: sum `quantity` for orders placed in range.
- `getAverageOrderValue`: sum `line_total` divided by distinct order count for orders placed in range; return zero when there are no orders.
- `getUniqueCustomers`: count distinct `customer_id` values for orders placed in range.
- `getRepeatCustomerOrders`: count distinct orders marked `is_repeat_customer` for orders placed in range.
- `getReturnCount`: count returned line items whose `return_date` is in range.
- `getReturnedUnits`: sum `quantity` for returned line items whose `return_date` is in range.

`getNetSales` is a period-activity metric: its sales and discounts use order dates, while its refunds use return dates. Validate that `startDate` is not after `endDate`.

## Project requirements

- Keep the supplied order history at `dataset.csv`; treat monetary values as USD because the source has no currency field.
- Load and type the line-item data, accounting for multiple rows per order.
- Build the starter dashboard with chart-ready metric results.
- Add tests for date normalization and metric behavior, including inclusive boundaries, distinct order counts, return-date filtering, and empty ranges.
- Document setup, date rules, metric definitions, usage, and quality checks in `README.md`.
- Run the project’s typecheck, lint, tests, and build. Use clear commit messages when committing project changes.
