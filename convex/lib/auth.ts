import { MutationCtx, QueryCtx } from "../_generated/server";
import { Doc } from "../_generated/dataModel";

/**
 * Resolves the acting user from the Clerk JWT identity — never from a
 * client-supplied argument — so a caller can never read or write another
 * user's data.
 */
export async function requireUser(
  ctx: QueryCtx | MutationCtx,
): Promise<Doc<"users">> {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) {
    throw new Error("Unauthenticated");
  }

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
    .unique();

  if (!user) {
    throw new Error("User profile not found");
  }

  return user;
}

export async function getIdentityOrNull(ctx: QueryCtx | MutationCtx) {
  return ctx.auth.getUserIdentity();
}
