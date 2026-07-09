import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { Id } from "./_generated/dataModel";

const DEFAULT_CHANNELS = ["general", "random", "engineering"];

export const list = query({
  args: {},
  returns: v.array(
    v.object({
      _id: v.id("channels"),
      _creationTime: v.number(),
      name: v.string(),
      createdAt: v.number(),
    }),
  ),
  handler: async (ctx) => {
    return await ctx.db.query("channels").order("asc").collect();
  },
});

export const create = mutation({
  args: { name: v.string() },
  returns: v.id("channels"),
  handler: async (ctx, args) => {
    const name = args.name.trim().toLowerCase().replace(/\s+/g, "-");
    if (name.length === 0) {
      throw new Error("Channel name cannot be empty");
    }

    const existing = await ctx.db
      .query("channels")
      .withIndex("by_name", (q) => q.eq("name", name))
      .unique();
    if (existing) {
      return existing._id;
    }

    return await ctx.db.insert("channels", {
      name,
      createdAt: Date.now(),
    });
  },
});

// Seed default channels so a fresh deployment has something to show.
export const ensureDefaults = mutation({
  args: {},
  returns: v.null(),
  handler: async (ctx) => {
    for (const name of DEFAULT_CHANNELS) {
      const existing = await ctx.db
        .query("channels")
        .withIndex("by_name", (q) => q.eq("name", name))
        .unique();
      if (!existing) {
        await ctx.db.insert("channels", { name, createdAt: Date.now() });
      }
    }
    return null;
  },
});

export const get = query({
  args: { channelId: v.id("channels") },
  returns: v.union(
    v.object({
      _id: v.id("channels"),
      _creationTime: v.number(),
      name: v.string(),
      createdAt: v.number(),
    }),
    v.null(),
  ),
  handler: async (ctx, args: { channelId: Id<"channels"> }) => {
    return await ctx.db.get(args.channelId);
  },
});
