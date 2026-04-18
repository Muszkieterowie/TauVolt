import Link from "next/link";
import { formatCompactNumber, formatCurrency, formatPercent } from "../lib/format";

export function AssetCard({
  asset,
  featured = false,
}: {
  asset: {
    _id: string;
    slug: string;
    title: string;
    locationLabel: string;
    minInvestment: number;
    targetRoiPct: number;
    capacityMw: number;
    energyType: string;
    sustainabilityRating: string;
    heroImageUrl?: string;
    waitlistOpen: boolean;
  };
  featured?: boolean;
}) {
  return (
    <article className={`asset-card ${featured ? "asset-card--featured" : ""}`}>
      <div
        className="asset-card__media"
        style={
          asset.heroImageUrl
            ? {
                backgroundImage: `linear-gradient(var(--image-overlay-top), var(--image-overlay-bottom)), url(${asset.heroImageUrl})`,
              }
            : undefined
        }
      >
        <span className="tag">{asset.energyType}</span>
        <span className="tag tag--soft">{asset.sustainabilityRating}</span>
      </div>
      <div className="asset-card__body">
        <div className="asset-card__header">
          <h3>{asset.title}</h3>
          <p>{asset.locationLabel}</p>
        </div>
        <div className="asset-card__metrics">
          <div>
            <span>ROI</span>
            <strong>{formatPercent(asset.targetRoiPct)}</strong>
          </div>
          <div>
            <span>Capacity</span>
            <strong>{formatCompactNumber(asset.capacityMw)} MW</strong>
          </div>
          <div>
            <span>Min. entry</span>
            <strong>{formatCurrency(asset.minInvestment)}</strong>
          </div>
        </div>
        <div className="asset-card__actions">
          <Link href={`/assets/${asset.slug}`} className="button button--primary">
            {asset.waitlistOpen ? "View Waitlist" : "View Asset"}
          </Link>
        </div>
      </div>
    </article>
  );
}
