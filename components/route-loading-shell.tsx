"use client";

import { usePathname } from "next/navigation";
import {
  AnalyticsPageSkeleton,
  AssetDetailPageSkeleton,
  LandingHomeSkeleton,
  MarketplacePageSkeleton,
  PortfolioPageSkeleton,
  SettingsPageSkeleton,
} from "./skeleton";

export function RouteLoadingShell() {
  const pathname = usePathname() ?? "/";

  if (pathname === "/") {
    return <LandingHomeSkeleton />;
  }

  if (pathname.startsWith("/assets/")) {
    return <AssetDetailPageSkeleton />;
  }

  if (pathname.startsWith("/assets")) {
    return <MarketplacePageSkeleton />;
  }

  if (pathname.startsWith("/portfolio")) {
    return <PortfolioPageSkeleton />;
  }

  if (pathname.startsWith("/analytics")) {
    return <AnalyticsPageSkeleton />;
  }

  if (pathname.startsWith("/settings")) {
    return <SettingsPageSkeleton />;
  }

  return <MarketplacePageSkeleton />;
}
