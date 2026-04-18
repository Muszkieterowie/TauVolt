import { ChartBars } from "../../components/chart-bars";
import { EmptyState } from "../../components/empty-state";
import { SiteShell } from "../../components/site-shell";
import { getAnalyticsPageData } from "../../lib/convex";

export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
  const data = await getAnalyticsPageData();

  if (!data.portfolioAnalytics) {
    return (
      <SiteShell active="analytics" title="Analytics" subtitle="Performance and reporting">
        <EmptyState
          title="Analytics data is not ready"
          description="Start the local Convex backend and re-run the seed mutation to populate analytics summaries."
        />
      </SiteShell>
    );
  }

  return (
    <SiteShell active="analytics" title="Reports" subtitle="Performance analytics">
      <section className="grid grid--two">
        <article className="panel">
          <p className="eyebrow">Portfolio analytics</p>
          <h2>{data.portfolioAnalytics.headlineValue}</h2>
          <ChartBars
            values={data.portfolioAnalytics.mixBreakdown.map((item) => item.percentage)}
            labels={data.portfolioAnalytics.mixBreakdown.map((item) => item.label.split(" ")[0])}
            tone="green"
            compact
          />
        </article>
        <article className="panel">
          <p className="eyebrow">Forecast blocks</p>
          <div className="forecast-grid">
            {data.portfolioAnalytics.forecastBlocks.map((block) => (
              <div key={block.title} className="forecast-card">
                <span>{block.title}</span>
                <strong>{block.value}</strong>
                <p>{block.detail}</p>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="grid grid--two">
        <article className="panel">
          <h2>Managed reports</h2>
          <div className="report-list">
            {Array.isArray(data.reports) &&
              data.reports.map((report) => (
                <article key={report._id} className="report-item">
                  <p className="eyebrow">{report.category}</p>
                  <h3>{report.title}</h3>
                  <p>{report.teaser}</p>
                </article>
              ))}
          </div>
        </article>
        <article className="panel">
          <h2>Tracked assets</h2>
          <div className="table-shell">
            <table>
              <thead>
                <tr>
                  <th>Asset cluster</th>
                  <th>Region</th>
                  <th>Capacity</th>
                  <th>Yield target</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {data.assets.map((asset) => (
                  <tr key={asset._id}>
                    <td>{asset.title}</td>
                    <td>{asset.locationLabel}</td>
                    <td>{asset.capacityMw} MW</td>
                    <td>{asset.targetRoiPct}%</td>
                    <td>{asset.lifecycleStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    </SiteShell>
  );
}
