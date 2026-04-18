import { ChartBars } from "../../components/chart-bars";
import { EmptyState } from "../../components/empty-state";
import { SiteShell } from "../../components/site-shell";
import { getPortfolioPageData } from "../../lib/convex";
import { formatCurrency, formatDate, formatPercent } from "../../lib/format";

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  const data = await getPortfolioPageData();

  if (!data.overview?.snapshot) {
    return (
      <SiteShell active="portfolio" title="Portfolio" subtitle="Your holdings and earnings">
        <EmptyState
          title="Portfolio data is not available"
          description="Make sure the local Convex deployment is running and the seed mutation has been executed."
        />
      </SiteShell>
    );
  }

  const snapshot = data.overview.snapshot;

  return (
    <SiteShell active="portfolio" title="Portfolio" subtitle="Performance and recent earnings">
      <section className="grid grid--three">
        <article className="stat-card stat-card--large">
          <span>Total net worth</span>
          <strong>{formatCurrency(snapshot.netWorth)}</strong>
          <p>{snapshot.sustainabilityScore} sustainability rating</p>
        </article>
        <article className="stat-card">
          <span>Total earnings</span>
          <strong>{formatCurrency(snapshot.totalEarnings)}</strong>
          <p>Carbon offset {snapshot.carbonOffsetTons} tons</p>
        </article>
        <article className="stat-card stat-card--accent">
          <span>Next dividend</span>
          <strong>{data.nextDistribution ? formatCurrency(data.nextDistribution.amount) : "N/A"}</strong>
          <p>
            {data.nextDistribution
              ? `Expected ${formatDate(data.nextDistribution.expectedPayoutDate)}`
              : "No distribution scheduled"}
          </p>
        </article>
      </section>

      <section className="grid grid--two">
        <article className="panel">
          <h2>Growth performance</h2>
          <ChartBars
            values={data.performance.map((row) => row.netWorth)}
            labels={data.performance.map((row) => row.bucketDate.slice(5, 7))}
          />
        </article>
        <article className="panel">
          <h2>Asset allocation</h2>
          <div className="allocation-list">
            {data.allocation.map((item) => (
              <div key={item.label}>
                <span>{item.label}</span>
                <strong>{formatPercent(item.percentage)}</strong>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="panel">
        <h2>Current holdings</h2>
        <div className="table-shell">
          <table>
            <thead>
              <tr>
                <th>Asset</th>
                <th>Status</th>
                <th>Principal</th>
                <th>Current value</th>
                <th>Earnings</th>
              </tr>
            </thead>
            <tbody>
              {data.holdings.map((holding) => (
                <tr key={holding._id}>
                  <td>{holding.asset?.title ?? "Unknown asset"}</td>
                  <td>{holding.holdingStatus}</td>
                  <td>{formatCurrency(holding.investedPrincipal)}</td>
                  <td>{formatCurrency(holding.currentValue)}</td>
                  <td>{formatCurrency(holding.earningsToDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel">
        <h2>Recent earnings</h2>
        <div className="table-shell">
          <table>
            <thead>
              <tr>
                <th>Source asset</th>
                <th>Type</th>
                <th>Status</th>
                <th>Date</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {data.transactions.map((transaction) => (
                <tr key={transaction._id}>
                  <td>{transaction.displayLabel}</td>
                  <td>{transaction.energyType ?? transaction.transactionType}</td>
                  <td>{transaction.transactionStatus}</td>
                  <td>{formatDate(transaction.transactionDate)}</td>
                  <td>{formatCurrency(transaction.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </SiteShell>
  );
}
