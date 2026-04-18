import type { QueryCtx, MutationCtx } from "./types";
import type { Doc, Id } from "../_generated/dataModel";

type Ctx = QueryCtx | MutationCtx;
const DEMO_EMAIL = process.env.TAUVOLT_DEMO_EMAIL ?? "alexander.vance@tauvolt.app";

async function getDemoUser(ctx: Ctx): Promise<Doc<"users"> | null> {
  const isLocalAnonymousDeployment =
    typeof process.env.CONVEX_DEPLOYMENT === "string" &&
    process.env.CONVEX_DEPLOYMENT.startsWith("anonymous:");

  if (!isLocalAnonymousDeployment) {
    return null;
  }

  return ctx.db
    .query("users")
    .withIndex("by_email", (q) => q.eq("email", DEMO_EMAIL))
    .unique();
}

export async function getCurrentUser(ctx: Ctx): Promise<Doc<"users"> | null> {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) {
    return getDemoUser(ctx);
  }

  const authIdentityId = identity.subject;
  const user = await ctx.db
    .query("users")
    .withIndex("by_auth_identity_id", (q) => q.eq("authIdentityId", authIdentityId))
    .unique();

  return user ?? getDemoUser(ctx);
}

export async function requireCurrentUser(ctx: Ctx): Promise<Doc<"users">> {
  const user = await getCurrentUser(ctx);
  if (!user) {
    throw new Error("Authentication required.");
  }
  return user;
}

export function asScopeId(id: Id<"users"> | Id<"assets">): string {
  return id;
}
