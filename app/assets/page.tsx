import { AssetCard } from "../../components/asset-card";
import { EmptyState } from "../../components/empty-state";
import { SiteShell } from "../../components/site-shell";
import { getAssetsPageData } from "../../lib/convex";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{
  q?: string;
  type?: string;
  country?: string;
  featured?: string;
}>;

export default async function AssetsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const data = await getAssetsPageData({
    q: params.q,
    energyType: params.type,
    country: params.country,
    featuredOnly: params.featured === "1",
  });

  return (
    <SiteShell active="assets" title="Marketplace" subtitle="Explore energy asset opportunities">
      <section className="hero-panel">
        <div>
          <p className="pill pill--filled">Investment Marketplace</p>
          <h2 className="hero-panel__title">The future of sustainable yield.</h2>
          <p className="hero-panel__copy">
            Discover tokenized energy infrastructure with familiar consumer-investing
            patterns and a tighter B2C focus.
          </p>
        </div>
        <a href="#asset-grid" className="button button--primary">
          Browse Assets
        </a>
      </section>

      <form className="filter-bar">
        <input
          type="search"
          name="q"
          defaultValue={params.q ?? ""}
          placeholder="Search infrastructure, location, or yield theme"
        />
        <select name="type" defaultValue={params.type ?? ""}>
          <option value="">All asset types</option>
          <option value="solar">Solar</option>
          <option value="wind">Wind</option>
          <option value="hydro">Hydro</option>
          <option value="storage">Storage</option>
          <option value="tidal">Tidal</option>
        </select>
        <select name="country" defaultValue={params.country ?? ""}>
          <option value="">All locations</option>
          <option value="Spain">Spain</option>
          <option value="United Kingdom">United Kingdom</option>
          <option value="USA">USA</option>
          <option value="Portugal">Portugal</option>
        </select>
        <label className="checkbox-inline">
          <input type="checkbox" name="featured" value="1" defaultChecked={params.featured === "1"} />
          Featured only
        </label>
        <button type="submit" className="button button--secondary">
          Apply
        </button>
      </form>

      {data.featured[0] ? (
        <section className="grid grid--two">
          <AssetCard asset={data.featured[0]} featured />
          <article className="waitlist-card">
            <p className="eyebrow">Next Release</p>
            <h3>Priority access for upcoming energy pools.</h3>
            <p>
              Use the waitlist flow for assets that are not yet live so we keep “Invest now”
              reserved for real reservation intent.
            </p>
            <a href="#asset-grid" className="button button--dark">
              Join the waitlist
            </a>
          </article>
        </section>
      ) : null}

      <section id="asset-grid" className="card-grid">
        {data.assets.length ? (
          data.assets.map((asset) => <AssetCard key={asset._id} asset={asset} />)
        ) : (
          <EmptyState
            title="No assets match this filter set"
            description="Try clearing one or more filters to see the seeded marketplace inventory."
          />
        )}
      </section>
    </SiteShell>
  );
}
