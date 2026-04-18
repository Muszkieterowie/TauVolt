import { query } from "./_generated/server";
import { getCurrentUser } from "./lib/auth";

export const currentUser = query({
  args: {},
  handler: async (ctx) => {
    return getCurrentUser(ctx);
  },
});
