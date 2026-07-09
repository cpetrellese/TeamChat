import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const MAX_MESSAGE_LENGTH = 2000;

export const list = query({
  args: { channelId: v.id("channels") },
  returns: v.array(
    v.object({
      _id: v.id("messages"),
      _creationTime: v.number(),
      channelId: v.id("channels"),
      author: v.string(),
      body: v.string(),
      createdAt: v.number(),
    }),
  ),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("messages")
      .withIndex("by_channel", (q) => q.eq("channelId", args.channelId))
      .order("asc")
      .collect();
  },
});

export const send = mutation({
  args: {
    channelId: v.id("channels"),
    author: v.string(),
    body: v.string(),
  },
  returns: v.id("messages"),
  handler: async (ctx, args) => {
    const author = args.author.trim();
    const body = args.body.trim();

    if (author.length === 0) {
      throw new Error("You must join with a display name before sending");
    }
    if (body.length === 0) {
      throw new Error("Message cannot be empty");
    }
    if (body.length > MAX_MESSAGE_LENGTH) {
      throw new Error(`Message must be ${MAX_MESSAGE_LENGTH} characters or fewer`);
    }

    const channel = await ctx.db.get(args.channelId);
    if (!channel) {
      throw new Error("Channel not found");
    }

    return await ctx.db.insert("messages", {
      channelId: args.channelId,
      author,
      body,
      createdAt: Date.now(),
    });
  },
});
