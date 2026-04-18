import { v } from "convex/values";
import { query } from "./_generated/server";
import { requireCurrentUser } from "./lib/auth";

export const getOverview = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireCurrentUser(ctx);
    const [latestSnapshot, upcomingDistribution] = await Promise.all([
      ctx.db
        .query("portfolioSnapshots")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .collect()
        .then((snapshots) =>
          snapshots.sort((a, b) => a.bucketDate.localeCompare(b.bucketDate)).at(-1) ?? null,
        ),
      ctx.db
        .query("distributions")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .collect()
        .then((rows) =>
          rows.sort((a, b) => a.expectedPayoutDate - b.expectedPayoutDate)[0] ?? null,
        ),
    ]);

    return {
      snapshot: latestSnapshot,
      upcomingDistribution,
    };
  },
});

export const getAllocation = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireCurrentUser(ctx);
    const latestSnapshot = await ctx.db
      .query("portfolioSnapshots")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect()
      .then((snapshots) =>
        snapshots.sort((a, b) => a.bucketDate.localeCompare(b.bucketDate)).at(-1) ?? null,
      );

    return latestSnapshot?.allocationSummary ?? [];
  },
});

export const getPerformanceSeries = query({
  args: {
    range: v.union(v.literal("1W"), v.literal("1M"), v.literal("1Y"), v.literal("ALL")),
  },
  handler: async (ctx, args) => {
    const user = await requireCurrentUser(ctx);
    const snapshots = await ctx.db
      .query("portfolioSnapshots")
      .withIndex("by_user_range", (q) =>
        q.eq("userId", user._id).eq("range", args.range),
      )
      .collect();

    return snapshots.sort((a, b) => a.bucketDate.localeCompare(b.bucketDate));
  },
});

export const listHoldings = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireCurrentUser(ctx);
    const holdings = await ctx.db
      .query("portfolioHoldings")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();

    return Promise.all(
      holdings.map(async (holding) => ({
        ...holding,
        asset: await ctx.db.get(holding.assetId),
      })),
    );
  },
});

export const listRecentTransactions = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireCurrentUser(ctx);
    const transactions = await ctx.db
      .query("portfolioTransactions")
      .withIndex("by_user_date", (q) => q.eq("userId", user._id))
      .collect();

    return transactions.sort((a, b) => b.transactionDate - a.transactionDate);
  },
});

export const getUpcomingDistribution = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireCurrentUser(ctx);
    const distributions = await ctx.db
      .query("distributions")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();

    return distributions.sort((a, b) => a.expectedPayoutDate - b.expectedPayoutDate)[0] ?? null;
  },
});
