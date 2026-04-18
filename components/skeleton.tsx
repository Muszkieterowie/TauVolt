import Link from "next/link";
import type { ReactNode } from "react";

function SkeletonBar({ className = "" }: { className?: string }) {
  return <span className={`skeleton-block ${className}`.trim()} aria-hidden />;
}

function SiteShellFrame({
  active,
  title,
  subtitle,
  children,
}: {
  active: "home" | "assets" | "portfolio" | "analytics" | "settings";
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  const keys = ["home", "assets", "portfolio", "analytics", "settings"] as const;
  const labels: Record<(typeof keys)[number], string> = {
    home: "Home",
    assets: "Assets",
    portfolio: "Portfolio",
    analytics: "Analytics",
    settings: "Settings",
  };
  const hrefs: Record<(typeof keys)[number], string> = {
    home: "/",
    assets: "/assets",
    portfolio: "/portfolio",
    analytics: "/analytics",
    settings: "/settings",
  };

  return (
    <div className="dashboard-layout" aria-busy="true">
      <span className="visually-hidden">Loading page content</span>
      <aside className="sidebar">
        <div className="brand-block">
          <span className="brand-mark">T</span>
          <span>
            <strong>TauVolt</strong>
            <small>Energy Fintech</small>
          </span>
        </div>
        <nav className="sidebar-nav">
          {keys.map((key) => (
            <Link
              key={key}
              href={hrefs[key]}
              className={`sidebar-link ${active === key ? "is-active" : ""}`}
              tabIndex={-1}
              prefetch={false}
            >
              {labels[key]}
            </Link>
          ))}
        </nav>
        <div className="sidebar-footer">
          <SkeletonBar className="skeleton-line skeleton-line--short" />
          <SkeletonBar className="skeleton-button skeleton-button--wide" />
        </div>
      </aside>
      <div className="main-column">
        <header className="topbar">
          <div className="skeleton-topbar-titles">
            <SkeletonBar className="skeleton-line skeleton-line--eyebrow" />
            <SkeletonBar className="skeleton-line skeleton-line--page-title" />
            <SkeletonBar className="skeleton-line skeleton-line--medium" />
          </div>
          <div className="topbar-meta">
            <SkeletonBar className="skeleton-pill-shape" />
            <SkeletonBar className="skeleton-avatar-badge" />
          </div>
        </header>
        <main className="page-content">
          <p className="visually-hidden">
            {title}. {subtitle}.
          </p>
          {children}
        </main>
      </div>
    </div>
  );
}

export function AssetCardSkeleton({ featured = false }: { featured?: boolean }) {
  return (
    <article className={`asset-card ${featured ? "asset-card--featured" : ""}`} aria-hidden>
      <div className="asset-card__media asset-card__media--skeleton">
        <SkeletonBar className="skeleton-chip" />
        <SkeletonBar className="skeleton-chip skeleton-chip--soft" />
      </div>
      <div className="asset-card__body">
        <div className="asset-card__header">
          <SkeletonBar className="skeleton-line skeleton-line--heading" />
          <SkeletonBar className="skeleton-line skeleton-line--long" />
        </div>
        <div className="asset-card__metrics">
          <div>
            <SkeletonBar className="skeleton-line skeleton-line--label" />
            <SkeletonBar className="skeleton-line skeleton-line--metric" />
          </div>
          <div>
            <SkeletonBar className="skeleton-line skeleton-line--label" />
            <SkeletonBar className="skeleton-line skeleton-line--metric" />
          </div>
          <div>
            <SkeletonBar className="skeleton-line skeleton-line--label" />
            <SkeletonBar className="skeleton-line skeleton-line--metric" />
          </div>
        </div>
        <div className="asset-card__actions">
          <SkeletonBar className="skeleton-button skeleton-button--primary" />
        </div>
      </div>
    </article>
  );
}

export function LandingHomeSkeleton() {
  return (
    <main className="landing-shell" aria-busy="true">
      <span className="visually-hidden">Loading TauVolt home</span>
      <header className="landing-topbar">
        <div className="brand-block">
          <span className="brand-mark">T</span>
          <span>
            <strong>TauVolt</strong>
            <small>Tokenized energy assets</small>
          </span>
        </div>
        <div className="landing-nav skeleton-landing-nav" aria-hidden>
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonBar key={i} className="skeleton-line skeleton-line--nav" />
          ))}
        </div>
      </header>

      <section className="home-hero">
        <div className="home-hero__copy">
          <SkeletonBar className="skeleton-line skeleton-line--eyebrow" />
          <div className="skeleton-hero-title">
            <SkeletonBar className="skeleton-line skeleton-line--hero-1" />
            <SkeletonBar className="skeleton-line skeleton-line--hero-2" />
          </div>
          <SkeletonBar className="skeleton-line skeleton-line--lead" />
          <SkeletonBar className="skeleton-line skeleton-line--lead skeleton-line--lead-2" />
          <div className="button-row skeleton-button-row">
            <SkeletonBar className="skeleton-button skeleton-button--primary" />
            <SkeletonBar className="skeleton-button skeleton-button--secondary" />
          </div>
        </div>
        <div className="home-hero__panel">
          <article className="stat-card stat-card--large skeleton-stat-card">
            <SkeletonBar className="skeleton-line skeleton-line--label" />
            <SkeletonBar className="skeleton-line skeleton-line--stat-large" />
            <SkeletonBar className="skeleton-line skeleton-line--long" />
          </article>
          <article className="panel skeleton-chart-panel">
            <SkeletonBar className="skeleton-line skeleton-line--heading-sm" />
            <div className="skeleton-chart-bars">
              {Array.from({ length: 5 }).map((_, i) => (
                <SkeletonBar key={i} className={`skeleton-chart-bar skeleton-chart-bar--${i}`} />
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section-heading">
        <div>
          <SkeletonBar className="skeleton-line skeleton-line--eyebrow" />
          <SkeletonBar className="skeleton-line skeleton-line--section-title" />
        </div>
        <SkeletonBar className="skeleton-button skeleton-button--dark" />
      </section>

      <section className="card-grid card-grid--three">
        <AssetCardSkeleton />
        <AssetCardSkeleton />
        <AssetCardSkeleton />
      </section>
    </main>
  );
}

export function MarketplacePageSkeleton() {
  return (
    <SiteShellFrame active="assets" title="Marketplace" subtitle="Explore energy asset opportunities">
      <section className="hero-panel skeleton-hero-panel">
        <div>
          <SkeletonBar className="skeleton-line skeleton-line--pill-wide" />
          <SkeletonBar className="skeleton-line skeleton-line--hero-panel-title" />
          <SkeletonBar className="skeleton-line skeleton-line--long" />
          <SkeletonBar className="skeleton-line skeleton-line--medium" />
        </div>
        <SkeletonBar className="skeleton-button skeleton-button--primary" />
      </section>

      <div className="filter-bar skeleton-filter-bar" aria-hidden>
        <SkeletonBar className="skeleton-filter-input" />
        <SkeletonBar className="skeleton-filter-input" />
        <SkeletonBar className="skeleton-filter-input" />
        <SkeletonBar className="skeleton-filter-check" />
        <SkeletonBar className="skeleton-button skeleton-button--secondary skeleton-filter-submit" />
      </div>

      <section className="grid grid--two">
        <AssetCardSkeleton featured />
        <article className="waitlist-card skeleton-waitlist">
          <SkeletonBar className="skeleton-line skeleton-line--eyebrow" />
          <SkeletonBar className="skeleton-line skeleton-line--heading" />
          <SkeletonBar className="skeleton-line skeleton-line--long" />
          <SkeletonBar className="skeleton-line skeleton-line--medium" />
          <SkeletonBar className="skeleton-button skeleton-button--dark skeleton-button--full" />
        </article>
      </section>

      <section className="card-grid">
        <AssetCardSkeleton />
        <AssetCardSkeleton />
        <AssetCardSkeleton />
        <AssetCardSkeleton />
      </section>
    </SiteShellFrame>
  );
}

export function AssetDetailPageSkeleton() {
  return (
    <SiteShellFrame active="assets" title="Asset Detail" subtitle="Loading asset">
      <section className="detail-hero">
        <div className="detail-hero__media detail-hero__media--skeleton">
          <SkeletonBar className="skeleton-line skeleton-line--chip" />
        </div>
        <div className="detail-hero__sidebar">
          <article className="metric-card metric-card--green skeleton-metric">
            <SkeletonBar className="skeleton-line skeleton-line--label-inverse" />
            <SkeletonBar className="skeleton-line skeleton-line--metric-inverse" />
          </article>
          <article className="metric-card skeleton-metric">
            <SkeletonBar className="skeleton-line skeleton-line--label" />
            <SkeletonBar className="skeleton-line skeleton-line--metric-lg" />
          </article>
          <div className="reserve-card skeleton-reserve">
            <SkeletonBar className="skeleton-line skeleton-line--eyebrow" />
            <SkeletonBar className="skeleton-line skeleton-line--heading" />
            <SkeletonBar className="skeleton-line skeleton-line--label" />
            <SkeletonBar className="skeleton-input" />
            <SkeletonBar className="skeleton-button skeleton-button--primary skeleton-button--full" />
          </div>
        </div>
      </section>

      <section className="grid grid--two">
        <article className="panel skeleton-panel">
          <SkeletonBar className="skeleton-line skeleton-line--eyebrow" />
          <div className="stats-stack">
            <SkeletonBar className="skeleton-line skeleton-line--stat-row" />
            <SkeletonBar className="skeleton-line skeleton-line--stat-row" />
          </div>
        </article>
        <article className="panel skeleton-panel">
          <SkeletonBar className="skeleton-line skeleton-line--eyebrow" />
          <div className="skeleton-chart-bars skeleton-chart-bars--lg">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonBar key={i} className="skeleton-chart-bar" />
            ))}
          </div>
        </article>
      </section>

      <section className="grid grid--two">
        <article className="panel skeleton-panel">
          <SkeletonBar className="skeleton-line skeleton-line--heading-sm" />
          <ul className="timeline skeleton-timeline">
            {Array.from({ length: 4 }).map((_, i) => (
              <li key={i}>
                <SkeletonBar className="skeleton-line skeleton-line--medium" />
                <SkeletonBar className="skeleton-line skeleton-line--short" />
              </li>
            ))}
          </ul>
        </article>
        <article className="panel skeleton-panel">
          <SkeletonBar className="skeleton-line skeleton-line--heading-sm" />
          <div className="spec-list skeleton-spec-list">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i}>
                <SkeletonBar className="skeleton-line skeleton-line--short" />
                <SkeletonBar className="skeleton-line skeleton-line--medium" />
              </div>
            ))}
          </div>
        </article>
      </section>
    </SiteShellFrame>
  );
}

export function PortfolioPageSkeleton() {
  return (
    <SiteShellFrame active="portfolio" title="Portfolio" subtitle="Performance and recent earnings">
      <section className="grid grid--three">
        {Array.from({ length: 3 }).map((_, i) => (
          <article key={i} className={`stat-card ${i === 0 ? "stat-card--large" : ""} ${i === 2 ? "stat-card--accent" : ""} skeleton-stat-card`}>
            <SkeletonBar className={`skeleton-line skeleton-line--label ${i === 2 ? "skeleton-line--on-accent" : ""}`} />
            <SkeletonBar className={`skeleton-line skeleton-line--stat-value ${i === 0 ? "skeleton-line--stat-xl" : ""} ${i === 2 ? "skeleton-line--on-accent" : ""}`} />
            <SkeletonBar className={`skeleton-line skeleton-line--long ${i === 2 ? "skeleton-line--on-accent" : ""}`} />
          </article>
        ))}
      </section>
      <section className="grid grid--two">
        <article className="panel skeleton-panel">
          <SkeletonBar className="skeleton-line skeleton-line--heading-sm" />
          <div className="skeleton-chart-bars skeleton-chart-bars--lg">
            {Array.from({ length: 10 }).map((_, i) => (
              <SkeletonBar key={i} className="skeleton-chart-bar" />
            ))}
          </div>
        </article>
        <article className="panel skeleton-panel">
          <SkeletonBar className="skeleton-line skeleton-line--heading-sm" />
          <div className="allocation-list">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i}>
                <SkeletonBar className="skeleton-line skeleton-line--medium" />
                <SkeletonBar className="skeleton-line skeleton-line--short" />
              </div>
            ))}
          </div>
        </article>
      </section>
      <article className="panel skeleton-panel">
        <SkeletonBar className="skeleton-line skeleton-line--heading-sm" />
        <div className="table-shell skeleton-table">
          <div className="skeleton-table-row skeleton-table-row--head">
            {Array.from({ length: 5 }).map((_, i) => (
              <SkeletonBar key={i} className="skeleton-line skeleton-line--table-head" />
            ))}
          </div>
          {Array.from({ length: 4 }).map((_, r) => (
            <div key={r} className="skeleton-table-row">
              {Array.from({ length: 5 }).map((_, c) => (
                <SkeletonBar key={c} className="skeleton-line skeleton-line--table-cell" />
              ))}
            </div>
          ))}
        </div>
      </article>
    </SiteShellFrame>
  );
}

export function AnalyticsPageSkeleton() {
  return (
    <SiteShellFrame active="analytics" title="Reports" subtitle="Performance analytics">
      <section className="grid grid--two">
        <article className="panel skeleton-panel">
          <SkeletonBar className="skeleton-line skeleton-line--eyebrow" />
          <SkeletonBar className="skeleton-line skeleton-line--heading" />
          <div className="skeleton-chart-bars">
            {Array.from({ length: 5 }).map((_, i) => (
              <SkeletonBar key={i} className="skeleton-chart-bar" />
            ))}
          </div>
        </article>
        <article className="panel skeleton-panel">
          <SkeletonBar className="skeleton-line skeleton-line--eyebrow" />
          <div className="forecast-grid">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="forecast-card skeleton-forecast-card">
                <SkeletonBar className="skeleton-line skeleton-line--label" />
                <SkeletonBar className="skeleton-line skeleton-line--metric" />
                <SkeletonBar className="skeleton-line skeleton-line--long" />
              </div>
            ))}
          </div>
        </article>
      </section>
      <section className="grid grid--two">
        <article className="panel skeleton-panel">
          <SkeletonBar className="skeleton-line skeleton-line--heading-sm" />
          <div className="report-list">
            {Array.from({ length: 3 }).map((_, i) => (
              <article key={i} className="report-item skeleton-report-item">
                <SkeletonBar className="skeleton-line skeleton-line--eyebrow" />
                <SkeletonBar className="skeleton-line skeleton-line--heading-sm" />
                <SkeletonBar className="skeleton-line skeleton-line--long" />
              </article>
            ))}
          </div>
        </article>
        <article className="panel skeleton-panel">
          <SkeletonBar className="skeleton-line skeleton-line--heading-sm" />
          <div className="table-shell skeleton-table">
            <div className="skeleton-table-row skeleton-table-row--head">
              {Array.from({ length: 5 }).map((_, i) => (
                <SkeletonBar key={i} className="skeleton-line skeleton-line--table-head" />
              ))}
            </div>
            {Array.from({ length: 5 }).map((_, r) => (
              <div key={r} className="skeleton-table-row">
                {Array.from({ length: 5 }).map((_, c) => (
                  <SkeletonBar key={c} className="skeleton-line skeleton-line--table-cell" />
                ))}
              </div>
            ))}
          </div>
        </article>
      </section>
    </SiteShellFrame>
  );
}

export function SettingsPageSkeleton() {
  return (
    <SiteShellFrame active="settings" title="Settings" subtitle="Account configuration">
      <section className="grid grid--two">
        <div className="panel form-panel skeleton-panel">
          <SkeletonBar className="skeleton-line skeleton-line--heading-sm" />
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton-form-field">
              <SkeletonBar className="skeleton-line skeleton-line--label" />
              <SkeletonBar className="skeleton-input" />
            </div>
          ))}
          <SkeletonBar className="skeleton-button skeleton-button--primary" />
        </div>
        <article className="panel skeleton-panel">
          <SkeletonBar className="skeleton-line skeleton-line--heading-sm" />
          <div className="settings-stack">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i}>
                <SkeletonBar className="skeleton-line skeleton-line--label" />
                <SkeletonBar className="skeleton-line skeleton-line--metric" />
              </div>
            ))}
          </div>
        </article>
      </section>
      <section className="grid grid--two">
        <div className="panel skeleton-panel">
          <SkeletonBar className="skeleton-line skeleton-line--heading-sm" />
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton-checkbox-row">
              <SkeletonBar className="skeleton-checkbox" />
              <SkeletonBar className="skeleton-line skeleton-line--medium" />
            </div>
          ))}
          <SkeletonBar className="skeleton-button skeleton-button--secondary" />
        </div>
        <div className="panel skeleton-panel">
          <SkeletonBar className="skeleton-line skeleton-line--heading-sm" />
          <div className="skeleton-form-field">
            <SkeletonBar className="skeleton-line skeleton-line--label" />
            <SkeletonBar className="skeleton-input" />
          </div>
          <div className="skeleton-form-row">
            <SkeletonBar className="skeleton-input skeleton-input--half" />
            <SkeletonBar className="skeleton-input skeleton-input--half" />
          </div>
          <SkeletonBar className="skeleton-button skeleton-button--primary" />
        </div>
      </section>
    </SiteShellFrame>
  );
}
