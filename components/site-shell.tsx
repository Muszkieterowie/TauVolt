"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useCallback, useEffect, useId, useState } from "react";
import { AppFooter } from "./app-footer";
import { NavMenuIcon } from "./nav-menu-icon";

type NavKey = "home" | "assets" | "portfolio" | "analytics" | "settings";

const appLinks: Array<{ href: string; label: string; key: NavKey }> = [
  { href: "/", label: "Home", key: "home" },
  { href: "/assets", label: "Assets", key: "assets" },
  { href: "/portfolio", label: "Portfolio", key: "portfolio" },
  { href: "/analytics", label: "Analytics", key: "analytics" },
  { href: "/settings", label: "Settings", key: "settings" },
];

export function SiteShell({
  active,
  title,
  subtitle,
  children,
  compactSidebar = false,
}: {
  active: NavKey;
  title: string;
  subtitle?: string;
  children: ReactNode;
  compactSidebar?: boolean;
}) {
  const pathname = usePathname();
  const [navOpen, setNavOpen] = useState(false);
  const navId = useId();
  const pageHeading = subtitle ?? title;
  const closeNav = useCallback(() => setNavOpen(false), []);
  const toggleNav = useCallback(() => setNavOpen((open) => !open), []);

  useEffect(() => {
    setNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!navOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setNavOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [navOpen]);

  return (
    <div className={`dashboard-layout ${navOpen ? "dashboard-layout--nav-open" : ""}`}>
      {navOpen ? (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close navigation menu"
          onClick={closeNav}
        />
      ) : null}

      <aside
        id={navId}
        className={`sidebar ${compactSidebar ? "sidebar--compact" : ""} ${navOpen ? "is-open" : ""}`}
      >
        <div className="sidebar__header">
          <Link href="/" className="brand-block" onClick={closeNav}>
            <span className="brand-mark">T</span>
            <span>
              <strong>TauVolt</strong>
              <small>Energy Fintech</small>
            </span>
          </Link>
          <button
            type="button"
            className="sidebar-close"
            onClick={closeNav}
            aria-label="Close navigation menu"
          >
            ×
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Primary">
          {appLinks.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className={`sidebar-link ${active === link.key ? "is-active" : ""}`}
              onClick={closeNav}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>Retail-focused energy asset access.</p>
          <Link href="/assets" className="button button--primary button--full" onClick={closeNav}>
            New Investment
          </Link>
        </div>
      </aside>

      <div className="main-column">
        <header className="mobile-topbar">
          <p className="mobile-topbar__title">{pageHeading}</p>
          <button
            type="button"
            className="menu-toggle menu-toggle--nav-end"
            aria-expanded={navOpen}
            aria-controls={navId}
            onClick={toggleNav}
          >
            <NavMenuIcon className="menu-toggle__icon" />
            <span className="sr-only">{navOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </header>

        <header className="topbar">
          <div className="topbar__titles">
            <p className="eyebrow">{title}</p>
            {subtitle ? <h1 className="page-title">{subtitle}</h1> : null}
          </div>
          <div className="topbar-meta">
            <span className="pill">Familiar fintech UI</span>
            <span className="avatar-badge">TV</span>
          </div>
        </header>
        <main className="page-content">{children}</main>
        <AppFooter align="end" />
      </div>
    </div>
  );
}
