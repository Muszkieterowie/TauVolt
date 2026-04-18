import { notFound, redirect } from "next/navigation";
import { ChartBars } from "../../../components/chart-bars";
import { AssetCard } from "../../../components/asset-card";
import { SiteShell } from "../../../components/site-shell";
import { createReservation, getAssetDetailData } from "../../../lib/convex";
import { formatCompactNumber, formatCurrency, formatPercent } from "../../../lib/format";

export const dynamic = "force-dynamic";

export default async function AssetDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ reserved?: string; error?: string }>;
}) {
  const { slug } = await params;
  const status = await searchParams;
  const data = await getAssetDetailData(slug);

  if (!data) {
    notFound();
  }
  const detail = data;

  async function reserveAction(formData: FormData) {
    "use server";
    const amount = Number(formData.get("amount"));
    try {
      await createReservation(detail.asset._id, amount);
      redirect(`/assets/${detail.asset.slug}?reserved=1`);
    } catch (error) {
      const message =
        error instanceof Error ? encodeURIComponent(error.message) : "Unable to reserve";
      redirect(`/assets/${detail.asset.slug}?error=${message}`);
    }
  }

  return (
    <SiteShell active="assets" title="Asset Detail" subtitle={detail.asset.title}>
      <section className="detail-hero">
        <div
          className="detail-hero__media"
          style={{
            backgroundImage: `linear-gradient(var(--image-overlay-top), var(--image-overlay-bottom)), url(${detail.asset.heroImageUrl})`,
          }}
        >
          <div className="location-chip">{detail.asset.locationLabel}</div>
        </div>
        <div className="detail-hero__sidebar">
          <article className="metric-card metric-card--green">
            <span>Annual CO2 offset</span>
            <strong>{formatCompactNumber(detail.metrics?.annualCo2OffsetTons ?? 0)} tons</strong>
          </article>
          <article className="metric-card">
            <span>Projected ROI</span>
            <strong>{formatPercent(detail.asset.projectedApyPct ?? detail.asset.targetRoiPct)}</strong>
          </article>
          <form action={reserveAction} className="reserve-card">
            <p className="eyebrow">Investment Portal</p>
            <h3>Reserve your position</h3>
            <label>
              Amount
              <input
                type="number"
                name="amount"
                min={detail.asset.minInvestment}
                defaultValue={detail.asset.minInvestment}
                step="1000"
              />
            </label>
            <button type="submit" className="button button--primary button--full">
              Invest Now
            </button>
            {status.reserved === "1" ? <p className="feedback success">Reservation created successfully.</p> : null}
            {status.error ? <p className="feedback error">{decodeURIComponent(status.error)}</p> : null}
          </form>
        </div>
      </section>

      <section className="grid grid--two">
        <article className="panel">
          <p className="eyebrow">Live generation</p>
          <div className="stats-stack">
            <div>
              <span>Current power output</span>
              <strong>{detail.metrics?.currentPowerOutputMw ?? 0} MW</strong>
            </div>
            <div>
              <span>Daily total yield</span>
              <strong>{detail.metrics?.dailyYieldMwh ?? 0} MWh</strong>
            </div>
          </div>
        </article>
        <article className="panel">
          <p className="eyebrow">Historical generation</p>
          <ChartBars
            values={detail.performance1M.map((row) => row.productionValue ?? 0)}
            labels={detail.performance1M.map((row) => row.bucketLabel)}
          />
        </article>
      </section>

      <section className="grid grid--two">
        <article className="panel">
          <h2>Investment roadmap</h2>
          <ul className="timeline">
            {detail.roadmap.map((item) => (
              <li key={item._id}>
                <strong>{item.phaseName}</strong>
                <span>{item.targetDateLabel}</span>
                <em>{item.phaseStatus.replaceAll("_", " ")}</em>
              </li>
            ))}
          </ul>
        </article>
        <article className="panel">
          <h2>Technical specifications</h2>
          <dl className="spec-list">
            {detail.technicalSpecs.map((spec) => (
              <div key={spec._id}>
                <dt>{spec.specKey}</dt>
                <dd>{spec.specValue}</dd>
              </div>
            ))}
            <div>
              <dt>Target ROI</dt>
              <dd>{formatPercent(detail.asset.targetRoiPct)}</dd>
            </div>
            <div>
              <dt>Capacity</dt>
              <dd>{formatCompactNumber(detail.asset.capacityMw)} MW</dd>
            </div>
            <div>
              <dt>Minimum investment</dt>
              <dd>{formatCurrency(detail.asset.minInvestment)}</dd>
            </div>
          </dl>
        </article>
      </section>

      <section className="panel">
        <h2>Related opportunities</h2>
        <div className="card-grid card-grid--three">
          {detail.relatedAssets.map((asset) => (
            <AssetCard key={asset._id} asset={asset} />
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
