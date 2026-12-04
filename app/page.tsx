import { getGrossSales, getOrderCount, getAverageOrderValue, getReturnCount, getUniqueCustomers } from "@/lib/metrics";
import { getOrderLines } from "@/lib/data";
import { MetricCard } from "@/components/metric-card";
import { normalizeDateRange } from "@/lib/date-normalizer";
import { formatDate } from "@/lib/date-utils";

function money(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(value);
}

export default function DashboardPage() {
  const { startDate, endDate } = normalizeDateRange("2025-05-01 to 2025-10-31");
  const sales = getGrossSales(startDate, endDate);
  const orders = getOrderCount(startDate, endDate);
  const aov = getAverageOrderValue(startDate, endDate);
  const returns = getReturnCount(startDate, endDate);
  const customers = getUniqueCustomers(startDate, endDate);
  const rows = getOrderLines();
  const monthly = Array.from({ length: 6 }, (_, index) => {
    const monthStart = new Date(Date.UTC(2025, 4 + index, 1));
    const monthEnd = new Date(Date.UTC(2025, 5 + index, 0));
    const value = getGrossSales(monthStart, monthEnd);
    return { label: monthStart.toLocaleString("en-US", { month: "short", timeZone: "UTC" }), value };
  });
  const maxMonthly = Math.max(...monthly.map((item) => item.value), 1);

  const cards = [
    { label: "Gross sales", value: money(sales), note: "Based on order date" },
    { label: "Orders", value: orders.toLocaleString(), note: "Distinct order IDs" },
    { label: "Average order value", value: money(aov), note: "Gross sales / orders" },
    { label: "Customers", value: customers.toLocaleString(), note: "Distinct customer IDs" },
    { label: "Returns", value: returns.toLocaleString(), note: "Based on return date" },
  ];

  return (
    <main className="shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">STORE PERFORMANCE / OVERVIEW</p>
          <h1>Sales insights</h1>
          <p className="subhead">A clear view of what is happening across your store.</p>
        </div>
        <div className="range-pill"><span className="dot" /> {formatDate(startDate)} — {formatDate(endDate)}</div>
      </header>

      <section className="metric-grid" aria-label="Key metrics">
        {cards.map((card) => (
          <MetricCard key={card.label} {...card} />
        ))}
      </section>

      <section className="content-grid">
        <article className="panel chart-panel">
          <div className="panel-heading">
            <div><p className="eyebrow">REVENUE</p><h2>Monthly gross sales</h2></div>
            <span className="muted">May – Oct 2025</span>
          </div>
          <div className="bars" role="img" aria-label="Monthly gross sales bar chart">
            {monthly.map((item) => (
              <div className="bar-column" key={item.label}>
                <strong>{money(item.value)}</strong>
                <div className="bar-track"><div className="bar" style={{ height: `${Math.max(4, item.value / maxMonthly * 100)}%` }} /></div>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="panel dataset-panel">
          <p className="eyebrow">DATASET</p>
          <h2>Order history</h2>
          <div className="dataset-number">{rows.length}</div>
          <p className="muted">Line items loaded from dataset.csv</p>
          <div className="dataset-meta"><span>Columns</span><strong>19</strong></div>
          <div className="dataset-meta"><span>Period</span><strong>May – Oct 2025</strong></div>
          <div className="dataset-meta"><span>Return tracking</span><strong>Return date</strong></div>
        </article>
      </section>
      <footer>SHOPIFY SALES INSIGHTS <span>DEMO DATA · USD</span></footer>
    </main>
  );
}
