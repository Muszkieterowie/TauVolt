import Link from "next/link";
import { AssetCard } from "../components/asset-card";
import { ChartBars } from "../components/chart-bars";
import { AppFooter } from "../components/app-footer";
import { LandingHeader } from "../components/landing-header";
import { getHomeData } from "../lib/convex";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { featuredAssets, assetCount } = await getHomeData();
  const heroChartValues = featuredAssets.slice(0, 5).map((asset) => asset.targetRoiPct);
  const heroChartLabels = featuredAssets.slice(0, 5).map((asset) => asset.title.split(" ")[0]);

  return (
    <main className="landing-shell">
      <LandingHeader />

      <section className="home-hero">
        <div className="home-hero__copy">
          <p className="eyebrow">Consumer energy investing</p>
          <h1>Direct retail access to tokenized energy infrastructure.</h1>
          <p className="lead">
            TauVolt turns the seeded Convex marketplace into a familiar investment flow:
            discover assets, understand yield and impact, reserve exposure, and track
            performance through a clear consumer dashboard.
          </p>
          <div className="button-row">
            <Link href="/assets" className="button button--primary">
              Explore Assets
            </Link>
            <Link href="/portfolio" className="button button--secondary">
              View Portfolio
            </Link>
          </div>
        </div>
        <div className="home-hero__panel">
          <article className="stat-card stat-card--large">
            <span>Featured opportunities</span>
            <strong>{assetCount}</strong>
            <p>Live marketplace cards backed by local Convex seed data.</p>
          </article>
          <article className="panel">
            <h2>Yield snapshot</h2>
            <ChartBars values={heroChartValues} labels={heroChartLabels} compact />
          </article>
        </div>
      </section>

      <section className="section-heading">
        <div>
          <p className="eyebrow">Featured assets</p>
          <h2>Curated infrastructure with strong, understandable narratives.</h2>
        </div>
        <Link href="/assets" className="button button--dark">
          Open Marketplace
        </Link>
      </section>

      <section className="card-grid card-grid--three">
        {featuredAssets.map((asset) => (
          <AssetCard key={asset._id} asset={asset} />
        ))}
      </section>

      <AppFooter align="center" />
    </main>
  );
}
