import { paginationOptsValidator } from "convex/server";
import { v } from "convex/values";
import { query, type QueryCtx } from "./_generated/server";
import type { Id } from "./_generated/dataModel";

async function getAssetDetailBundle(ctx: QueryCtx, assetId: Id<"assets">) {
  const asset = await ctx.db.get(assetId);
  if (!asset) {
    return null;
  }

  const [metrics, roadmap, technicalSpecs] = await Promise.all([
    ctx.db
      .query("assetMetrics")
      .withIndex("by_asset", (q) => q.eq("assetId", asset._id))
      .unique(),
    ctx.db
      .query("assetRoadmapMilestones")
      .withIndex("by_asset", (q) => q.eq("assetId", asset._id))
      .collect(),
    ctx.db
      .query("assetTechnicalSpecs")
      .withIndex("by_asset", (q) => q.eq("assetId", asset._id))
      .collect(),
  ]);

  return {
    asset,
    metrics,
    roadmap: roadmap.sort((a, b) => a.sortOrder - b.sortOrder),
    technicalSpecs: technicalSpecs.sort((a, b) => a.sortOrder - b.sortOrder),
  };
}

export const listMarketplace = query({
  args: {
    filters: v.optional(
      v.object({
        energyType: v.optional(
          v.union(
            v.literal("solar"),
            v.literal("wind"),
            v.literal("hydro"),
            v.literal("storage"),
            v.literal("geothermal"),
            v.literal("tidal"),
          ),
        ),
        country: v.optional(v.string()),
        featuredOnly: v.optional(v.boolean()),
        lifecycleStatus: v.optional(
          v.union(
            v.literal("draft"),
            v.literal("coming_soon"),
            v.literal("funding"),
            v.literal("operational"),
            v.literal("maintenance"),
            v.literal("archived"),
          ),
        ),
        minTargetRoiPct: v.optional(v.number()),
      }),
    ),
    pagination: paginationOptsValidator,
  },
  handler: async (ctx, args) => {
    const page = await ctx.db.query("assets").paginate(args.pagination);

    const filtered = page.page.filter((asset) => {
      if (args.filters?.energyType && asset.energyType !== args.filters.energyType) {
        return false;
      }
      if (args.filters?.country && asset.country !== args.filters.country) {
        return false;
      }
      if (args.filters?.featuredOnly && !asset.featured) {
        return false;
      }
      if (
        args.filters?.lifecycleStatus &&
        asset.lifecycleStatus !== args.filters.lifecycleStatus
      ) {
        return false;
      }
      if (
        typeof args.filters?.minTargetRoiPct === "number" &&
        asset.targetRoiPct < args.filters.minTargetRoiPct
      ) {
        return false;
      }
      return asset.lifecycleStatus !== "archived";
    });

    return {
      ...page,
      page: filtered,
    };
  },
});

export const getAssetBySlug = query({
  args: {
    slug: v.string(),
  },
  handler: async (ctx, args) => {
    return ctx.db
      .query("assets")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();
  },
});

export const getAssetCards = query({
  args: {
    featuredOnly: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const assets = await ctx.db.query("assets").collect();
    return assets
      .filter((asset) => asset.lifecycleStatus !== "archived")
      .filter((asset) => (args.featuredOnly ? asset.featured : true));
  },
});

export const searchAssets = query({
  args: {
    query: v.string(),
    filters: v.optional(
      v.object({
        featuredOnly: v.optional(v.boolean()),
        energyType: v.optional(
          v.union(
            v.literal("solar"),
            v.literal("wind"),
            v.literal("hydro"),
            v.literal("storage"),
            v.literal("geothermal"),
            v.literal("tidal"),
          ),
        ),
      }),
    ),
  },
  handler: async (ctx, args) => {
    const queryText = args.query.trim().toLowerCase();
    const assets = await ctx.db.query("assets").collect();

    return assets.filter((asset) => {
      const matchesText =
        asset.title.toLowerCase().includes(queryText) ||
        asset.summary.toLowerCase().includes(queryText) ||
        asset.locationLabel.toLowerCase().includes(queryText);
      if (!matchesText) {
        return false;
      }
      if (args.filters?.featuredOnly && !asset.featured) {
        return false;
      }
      if (args.filters?.energyType && asset.energyType !== args.filters.energyType) {
        return false;
      }
      return asset.lifecycleStatus !== "archived";
    });
  },
});

export const getAssetOverview = query({
  args: {
    assetId: v.optional(v.id("assets")),
    slug: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const asset =
      args.assetId !== undefined
        ? await ctx.db.get(args.assetId)
        : args.slug
          ? await ctx.db
              .query("assets")
              .withIndex("by_slug", (q) => q.eq("slug", args.slug!))
              .unique()
          : null;

    if (!asset) {
      return null;
    }

    return getAssetDetailBundle(ctx, asset._id);
  },
});

export const getAssetTechnicalSpecs = query({
  args: {
    assetId: v.id("assets"),
  },
  handler: async (ctx, args) => {
    const specs = await ctx.db
      .query("assetTechnicalSpecs")
      .withIndex("by_asset", (q) => q.eq("assetId", args.assetId))
      .collect();

    return specs.sort((a, b) => a.sortOrder - b.sortOrder);
  },
});

export const getAssetRoadmap = query({
  args: {
    assetId: v.id("assets"),
  },
  handler: async (ctx, args) => {
    const milestones = await ctx.db
      .query("assetRoadmapMilestones")
      .withIndex("by_asset", (q) => q.eq("assetId", args.assetId))
      .collect();

    return milestones.sort((a, b) => a.sortOrder - b.sortOrder);
  },
});
