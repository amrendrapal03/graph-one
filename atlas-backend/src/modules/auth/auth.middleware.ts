import type { PrismaClient } from "@prisma/client";
import { createMiddleware } from "hono/factory";
import type { Env } from "../../config/db.js";
import type { UserRecord } from "./repository.js";
import { PrismaAuthRepository } from "./prisma-repository.js";
import { AuthService } from "./service.js";

type AuthEnv = {
  Bindings: Env;
  Variables: { prisma: PrismaClient; user: UserRecord };
};

export const requireAuth = createMiddleware<AuthEnv>(async (c, next) => {
  const authHeader = c.req.header("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return c.json(
      {
        error: {
          code: "UNAUTHORIZED",
          message: "Missing or invalid authentication token.",
        },
      },
      401,
    );
  }

  const token = authHeader.slice(7);
  const service = new AuthService(new PrismaAuthRepository(c.var.prisma));
  const user = await service.resolveUser(token);
  c.set("user", user);

  await next();
});
