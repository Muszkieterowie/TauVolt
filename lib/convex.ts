import "server-only";

import { ConvexHttpClient } from "convex/browser";
import { api } from "../convex/_generated/api";

function getConvexUrl() {
  const url = process.env.NEXT_PUBLIC_CONVEX_URL;
  if (!url) {
    throw new Error("NEXT_PUBLIC_CONVEX_URL is not configured.");
  }
  return url;
}

export function createConvexClient() {
  return new ConvexHttpClient(getConvexUrl());
}

export async function getHomeData() {
  const client = createConvexClient();
  const [featuredAssets, marketplace] = await Promise.all([
    client.query(api.assets.getAssetCards, { featuredOnly: true }),
    client.query(api.assets.listMarketplace, {
      filters: { featuredOnly: false },
      pagination: { cursor: null, numItems: 12 },
    }),
  ]);

  return {
    featuredAssets,
    assetCount: marketplace.page.length,
  };
}

export async function getAssetsPageData(filters: {
  q?: string;
  energyType?: string;
  country?: string;
  featuredOnly?: boolean;
}) {
  const client = createConvexClient();

  const energyType = filters.energyType as
    | "solar"
    | "wind"
    | "hydro"
    | "storage"
    | "geothermal"
    | "tidal"
    | undefined;

  const assets = filters.q
    ? await client.query(api.assets.searchAssets, {
        query: filters.q,
        filters: {
          energyType,
          featuredOnly: filters.featuredOnly,
        },
      })
    : (
        await client.query(api.assets.listMarketplace, {
          filters: {
            energyType,
            country: filters.country,
            featuredOnly: filters.featuredOnly,
          },
          pagination: { cursor: null, numItems: 24 },
        })
      ).page;

  const featured = await client.query(api.assets.getAssetCards, { featuredOnly: true });
  return { assets, featured };
}

export async function getAssetDetailData(slug: string) {
  const client = createConvexClient();
  const overview = await client.query(api.assets.getAssetOverview, { slug });

  if (!overview) {
    return null;
  }

  const [performance1M, relatedAssets, reservations] = await Promise.all([
    client.query(api.analytics.getAssetPerformanceSeries, {
      assetId: overview.asset._id,
      range: "1M",
    }),
    client.query(api.assets.getAssetCards, { featuredOnly: false }),
    client.query(api.investments.listUserReservations, {}).catch(() => []),
  ]);

  return {
    ...overview,
    performance1M,
    relatedAssets: relatedAssets.filter((asset) => asset._id !== overview.asset._id).slice(0, 3),
    reservations,
  };
}

export async function getPortfolioPageData() {
  const client = createConvexClient();

  const [overview, allocation, performance, holdings, transactions, nextDistribution] =
    await Promise.all([
      client.query(api.portfolio.getOverview, {}),
      client.query(api.portfolio.getAllocation, {}),
      client.query(api.portfolio.getPerformanceSeries, { range: "1Y" }),
      client.query(api.portfolio.listHoldings, {}),
      client.query(api.portfolio.listRecentTransactions, {}),
      client.query(api.portfolio.getUpcomingDistribution, {}),
    ]);

  return {
    overview,
    allocation,
    performance,
    holdings,
    transactions,
    nextDistribution,
  };
}

export async function getAnalyticsPageData() {
  const client = createConvexClient();
  const [portfolioAnalytics, reports, assets] = await Promise.all([
    client.query(api.analytics.getPortfolioAnalytics, { range: "1Y" }),
    client.query(api.insights.listReports, {}),
    client.query(api.assets.getAssetCards, { featuredOnly: false }),
  ]);

  return {
    portfolioAnalytics,
    reports,
    assets,
  };
}

export async function getSettingsPageData() {
  const client = createConvexClient();
  return client.query(api.settings.getAccountConfiguration, {});
}

export async function createReservation(assetId: string, amount: number) {
  const client = createConvexClient();
  return client.mutation(api.investments.createReservation, {
    assetId: assetId as never,
    amount,
  });
}

export async function updateProfile(input: {
  legalName?: string;
  publicProfile?: boolean;
  residencyCountry?: string;
  riskProfile?: string;
}) {
  const client = createConvexClient();
  return client.mutation(api.settings.updateProfile, input);
}

export async function updateNotificationPreferences(input: {
  yieldAlerts?: boolean;
  volatilityPulse?: boolean;
  impactReports?: boolean;
  marketplaceAnnouncements?: boolean;
}) {
  const client = createConvexClient();
  return client.mutation(api.settings.updateNotificationPreferences, input);
}

export async function createFinancialNode(input: {
  nodeType: "bank" | "wallet";
  providerName: string;
  maskedIdentifier: string;
}) {
  const client = createConvexClient();
  return client.mutation(api.settings.createFinancialNodePlaceholder, input);
}
