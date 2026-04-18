"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useState } from "react";
import { NavMenuIcon } from "./nav-menu-icon";

const NAV_LINKS = [
  { href: "/assets", label: "Assets" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/analytics", label: "Analytics" },
  { href: "/settings", label: "Settings" },
] as const;

export function LandingHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((v) => !v), []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close]);

  return (
    <header className="landing-topbar">
      <Link href="/" className="brand-block" onClick={close}>
        <span className="brand-mark">T</span>
        <span>
          <strong>TauVolt</strong>
          <small>Tokenized energy assets</small>
        </span>
      </Link>

      {open ? (
        <button
          type="button"
          className="landing-nav-backdrop"
          aria-label="Close menu"
          onClick={close}
        />
      ) : null}

      <nav id={panelId} className={`landing-nav landing-nav--panel ${open ? "is-open" : ""}`} aria-label="Primary">
        <div className="landing-nav-drawer-head">
          <span className="landing-nav-drawer-title">Menu</span>
          <button type="button" className="landing-nav-drawer-close" onClick={close} aria-label="Close menu">
            ×
          </button>
        </div>
        {NAV_LINKS.map((item) => (
          <Link key={item.href} href={item.href} className="landing-nav-link" onClick={close}>
            {item.label}
          </Link>
        ))}
      </nav>

      <button
        type="button"
        className="landing-menu-toggle"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
      >
        <NavMenuIcon className="landing-menu-toggle__icon" />
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>
    </header>
  );
}
