import { Hono } from "hono";
import { z } from "zod";
import type { PrismaClient } from "@prisma/client";
import type { Env } from "../../config/db.js";
import { getWatchlist, addToWatchlist, removeFromWatchlist } from "./watchlist.controller.js";

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient } };

export const watchlistRouter = new Hono<AppEnv>();

export const addToWatchlistSchema = z.object({
  targetId: z.string().cuid(),
  type: z.enum(["startup", "investor"]),
});

export const removeFromWatchlistSchema = z.object({
  type: z.enum(["startup", "investor"]).default("startup"),
});

export type AddToWatchlistInput = z.infer<typeof addToWatchlistSchema>;
export type RemoveFromWatchlistInput = z.infer<typeof removeFromWatchlistSchema>;

watchlistRouter.get("/", async (c) => {
  return getWatchlist(c);
});

watchlistRouter.post("/", async (c) => {
  const jsonBody = await c.req.json().catch(() => ({}));
  const parsed = addToWatchlistSchema.safeParse(jsonBody);
  
  if (!parsed.success) {
    return c.json({ error: "VALIDATION_ERROR", details: parsed.error.flatten() }, 400);
  }
  
  return addToWatchlist(c, parsed.data);
});

watchlistRouter.delete("/:id", async (c) => {
  const id = c.req.param("id");
  if (!id) {
    return c.json({ error: "VALIDATION_ERROR", message: "ID parameter is required" }, 400);
  }

  const parsed = removeFromWatchlistSchema.safeParse(c.req.query());
  if (!parsed.success) {
    return c.json({ error: "VALIDATION_ERROR", details: parsed.error.flatten() }, 400);
  }

  return removeFromWatchlist(c, id, parsed.data);
});

