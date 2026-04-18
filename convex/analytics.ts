import { v } from "convex/values";
import { query } from "./_generated/server";
import { requireCurrentUser, asScopeId } from "./lib/auth";

const rangeValidator = v.union(v.literal("1W"), v.literal("1M"), v.literal("1Y"), v.literal("ALL"));

export const getAssetPerformanceSeries = query({
  args: {
    assetId: v.id("assets"),
    range: rangeValidator,
  },
  handler: async (ctx, args) => {
    const rows = await ctx.db
      .query("assetPerformanceSnapshots")
      .withIndex("by_asset_period", (q) =>
        q.eq("assetId", args.assetId).eq("period", args.range),
      )
      .collect();

    return rows.sort((a, b) => a.timestamp - b.timestamp);
  },
});

export const getAssetImpactSummary = query({
  args: {
    assetId: v.id("assets"),
  },
  handler: async (ctx, args) => {
    const metrics = await ctx.db
      .query("assetMetrics")
      .withIndex("by_asset", (q) => q.eq("assetId", args.assetId))
      .unique();

    return {
      annualCo2OffsetTons: metrics?.annualCo2OffsetTons ?? 0,
      homesPowered: metrics?.homesPowered ?? 0,
      currentPowerOutputMw: metrics?.currentPowerOutputMw ?? 0,
      dailyYieldMwh: metrics?.dailyYieldMwh ?? 0,
    };
  },
});

export const getPortfolioAnalytics = query({
  args: {
    range: rangeValidator,
  },
  handler: async (ctx, args) => {
    const user = await requireCurrentUser(ctx);
    const summaries = await ctx.db
      .query("analyticsSummaries")
      .withIndex("by_scope_window", (q) =>
        q.eq("scope", "portfolio").eq("timeWindow", args.range),
      )
      .collect();

    return (
      summaries.find((summary) => summary.scopeId === asScopeId(user._id)) ?? null
    );
  },
});
