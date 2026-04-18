import { query } from "./_generated/server";
import { requireCurrentUser } from "./lib/auth";

export const getViewerProfile = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireCurrentUser(ctx);
    const profile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .unique();

    return {
      user,
      profile,
    };
  },
});
