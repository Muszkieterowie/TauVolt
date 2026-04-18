import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireCurrentUser } from "./lib/auth";

const RESERVATION_TTL_MS = 1000 * 60 * 60 * 24 * 7;

export const createReservation = mutation({
  args: {
    assetId: v.id("assets"),
    amount: v.number(),
  },
  handler: async (ctx, args) => {
    const user = await requireCurrentUser(ctx);
    const asset = await ctx.db.get(args.assetId);
    if (!asset) {
      throw new Error("Asset not found.");
    }
    if (asset.lifecycleStatus === "archived") {
      throw new Error("Asset is no longer available.");
    }
    if (args.amount < asset.minInvestment) {
      throw new Error("Amount is below the minimum investment.");
    }
    if (asset.investmentAvailabilityPct <= 0) {
      throw new Error("Asset is fully allocated.");
    }

    const now = Date.now();
    return ctx.db.insert("investmentReservations", {
      userId: user._id,
      assetId: asset._id,
      requestedAmount: args.amount,
      currency: "EUR",
      reservationStatus: "active",
      sourceChannel: "app",
      createdAt: now,
      expiresAt: now + RESERVATION_TTL_MS,
    });
  },
});

export const listUserReservations = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireCurrentUser(ctx);
    const reservations = await ctx.db
      .query("investmentReservations")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .collect();

    return Promise.all(
      reservations.map(async (reservation) => ({
        ...reservation,
        asset: await ctx.db.get(reservation.assetId),
      })),
    );
  },
});

export const cancelReservation = mutation({
  args: {
    reservationId: v.id("investmentReservations"),
  },
  handler: async (ctx, args) => {
    const user = await requireCurrentUser(ctx);
    const reservation = await ctx.db.get(args.reservationId);

    if (!reservation || reservation.userId !== user._id) {
      throw new Error("Reservation not found.");
    }

    await ctx.db.patch(args.reservationId, {
      reservationStatus: "cancelled",
    });
  },
});
