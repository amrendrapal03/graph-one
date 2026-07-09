import type { Context } from "hono";
import type { AddToWatchlistInput, RemoveFromWatchlistInput } from "./watchlist.router.js";
import * as watchlistService from "./watchlist.service.js";

export const getWatchlist = async (c: Context<any>) => {
  try {
    const prisma = c.var.prisma;
    const userId = (c.var as any).user?.id ;

    if (!userId) {
      return c.json({ error: { code: "UNAUTHORIZED", message: "Unauthorized access." } }, 401);
    }

    const data = await watchlistService.fetchWatchlist(prisma, userId);
    return c.json({ success: true, data });
  } catch (error: any) {
    return c.json({ error: { code: "INTERNAL_SERVER_ERROR", message: error.message } }, 500);
  }
};

export const addToWatchlist = async (c: Context<any>, dto: AddToWatchlistInput) => {
  try {
    const prisma = c.var.prisma;
    const userId = (c.var as any).user?.id;
    
    if (!userId) {
      return c.json({ error: { code: "UNAUTHORIZED", message: "Unauthorized access." } }, 401);
    }

    const entry = await watchlistService.addItem(prisma, userId, dto.targetId, dto.type);
    return c.json({ success: true, data: entry }, 201);
  } catch (error: any) {
    return c.json({ error: { code: "INTERNAL_SERVER_ERROR", message: error.message } }, 500);
  }
};

export const removeFromWatchlist = async (c: Context<any>, id: string, query: RemoveFromWatchlistInput) => {
  try {
    const prisma = c.var.prisma;
    const userId = (c.var as any).user?.id;

    if (!userId) {
      return c.json({ error: { code: "UNAUTHORIZED", message: "Unauthorized access." } }, 401);
    }

    await watchlistService.removeItem(prisma, userId, id, query.type);
    return c.json({ success: true, message: "Successfully removed item." });
  } catch (error: any) {
    return c.json({ error: { code: "INTERNAL_SERVER_ERROR", message: error.message } }, 500);
  }
};