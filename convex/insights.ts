import { paginationOptsValidator } from "convex/server";
import { v } from "convex/values";
import { query } from "./_generated/server";

export const listReports = query({
  args: {
    category: v.optional(
      v.union(
        v.literal("market"),
        v.literal("impact"),
        v.literal("regulation"),
        v.literal("forecast"),
        v.literal("portfolio"),
      ),
    ),
    pagination: v.optional(paginationOptsValidator),
  },
  handler: async (ctx, args) => {
    const records = await ctx.db.query("insightReports").collect();
    const filtered = records
      .filter((report) => (args.category ? report.category === args.category : true))
      .sort((a, b) => b.effectiveDate - a.effectiveDate);

    if (!args.pagination) {
      return filtered;
    }

    const start = args.pagination.cursor ? Number(args.pagination.cursor) : 0;
    const page = filtered.slice(start, start + args.pagination.numItems);
    const nextCursor =
      start + args.pagination.numItems < filtered.length
        ? String(start + args.pagination.numItems)
        : null;

    return {
      page,
      isDone: nextCursor === null,
      continueCursor: nextCursor,
      pageStatus: null,
    };
  },
});

export const getReport = query({
  args: {
    slug: v.optional(v.string()),
    reportId: v.optional(v.id("insightReports")),
  },
  handler: async (ctx, args) => {
    if (args.reportId) {
      return ctx.db.get(args.reportId);
    }
    if (args.slug) {
      return ctx.db
        .query("insightReports")
        .withIndex("by_slug", (q) => q.eq("slug", args.slug!))
        .unique();
    }
    return null;
  },
});
