import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireCurrentUser } from "./lib/auth";

export const getAccountConfiguration = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireCurrentUser(ctx);
    const [profile, notifications, financialNodes, security] = await Promise.all([
      ctx.db
        .query("userProfiles")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .unique(),
      ctx.db
        .query("notificationPreferences")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .unique(),
      ctx.db
        .query("linkedFinancialNodes")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .collect(),
      ctx.db
        .query("securitySettings")
        .withIndex("by_user", (q) => q.eq("userId", user._id))
        .unique(),
    ]);

    return {
      user,
      profile,
      notifications,
      financialNodes,
      security,
    };
  },
});

export const updateProfile = mutation({
  args: {
    legalName: v.optional(v.string()),
    publicProfile: v.optional(v.boolean()),
    residencyCountry: v.optional(v.string()),
    riskProfile: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await requireCurrentUser(ctx);
    const profile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .unique();

    if (!profile) {
      throw new Error("Profile not found.");
    }

    await ctx.db.patch(profile._id, args);
  },
});

export const updateNotificationPreferences = mutation({
  args: {
    yieldAlerts: v.optional(v.boolean()),
    volatilityPulse: v.optional(v.boolean()),
    impactReports: v.optional(v.boolean()),
    marketplaceAnnouncements: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const user = await requireCurrentUser(ctx);
    const preferences = await ctx.db
      .query("notificationPreferences")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .unique();

    if (!preferences) {
      throw new Error("Notification preferences not found.");
    }

    await ctx.db.patch(preferences._id, args);
  },
});

export const listFinancialNodes = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireCurrentUser(ctx);
    return ctx.db
      .query("linkedFinancialNodes")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();
  },
});

export const createFinancialNodePlaceholder = mutation({
  args: {
    nodeType: v.union(v.literal("bank"), v.literal("wallet")),
    providerName: v.string(),
    maskedIdentifier: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await requireCurrentUser(ctx);
    return ctx.db.insert("linkedFinancialNodes", {
      userId: user._id,
      nodeType: args.nodeType,
      providerName: args.providerName,
      maskedIdentifier: args.maskedIdentifier,
      status: "pending",
      isPrimary: false,
    });
  },
});

export const deleteFinancialNode = mutation({
  args: {
    nodeId: v.id("linkedFinancialNodes"),
  },
  handler: async (ctx, args) => {
    const user = await requireCurrentUser(ctx);
    const node = await ctx.db.get(args.nodeId);
    if (!node || node.userId !== user._id) {
      throw new Error("Financial node not found.");
    }
    await ctx.db.delete(args.nodeId);
  },
});

export const setPrimaryFinancialNode = mutation({
  args: {
    nodeId: v.id("linkedFinancialNodes"),
  },
  handler: async (ctx, args) => {
    const user = await requireCurrentUser(ctx);
    const nodes = await ctx.db
      .query("linkedFinancialNodes")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();

    const target = nodes.find((node) => node._id === args.nodeId);
    if (!target) {
      throw new Error("Financial node not found.");
    }

    await Promise.all(
      nodes.map((node) =>
        ctx.db.patch(node._id, {
          isPrimary: node._id === args.nodeId,
        }),
      ),
    );
  },
});
