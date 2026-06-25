import { Hono } from "hono";
import { z } from "zod";
import type { PrismaClient } from "@prisma/client";
import type { Env } from "../../config/db.js";
import { registerRequestSchema, loginRequestSchema, forgotPasswordRequestSchema, resetPasswordRequestSchema } from "./contracts.js";
import { ModuleError, UnauthorizedError } from "./errors.js";
import type { AuthService } from "./service.js";
import { requireAuth } from "./auth.middleware.js";
import type { UserRecord } from "./repository.js";

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient; user: UserRecord } };
type ServiceFactory = (c: { var: { prisma: PrismaClient } }) => AuthService;

function parse<TSchema extends z.ZodTypeAny>(
  schema: TSchema,
  input: unknown,
): z.infer<TSchema> {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new ModuleError(
      400,
      "VALIDATION_ERROR",
      "The request did not match the required contract.",
      result.error.flatten(),
    );
  }
  return result.data as z.infer<TSchema>;
}

async function readJson(c: { req: { json: () => Promise<unknown> } }): Promise<unknown> {
  try {
    return await c.req.json();
  } catch {
    throw new ModuleError(400, "INVALID_JSON", "Request body must be valid JSON.");
  }
}

function extractSessionToken(c: { req: { header: (name: string) => string | undefined } }): string {
  const authHeader = c.req.header("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new UnauthorizedError();
  }
  return authHeader.slice(7);
}

export function createAuthRoutes(getService: ServiceFactory): Hono<AppEnv> {
  const router = new Hono<AppEnv>();

  router.post("/register", async (c) => {
    const input = parse(registerRequestSchema, await readJson(c));
    const result = await getService(c).register(input);
    return c.json({ data: result }, 201);
  });

  router.post("/login", async (c) => {
    const input = parse(loginRequestSchema, await readJson(c));
    const result = await getService(c).login(input);
    return c.json({ data: result });
  });

  router.post("/logout", async (c) => {
    const token = extractSessionToken(c);
    await getService(c).logout(token);
    return c.json({ data: { message: "Logged out." } });
  });

  router.get("/me", async (c) => {
    const token = extractSessionToken(c);
    const user = await getService(c).getMe(token);
    return c.json({ data: { user } });
  });

  router.get("/sessions", requireAuth, async (c) => {
    const user = c.get("user");
    const sessions = await getService(c).listSessions(user.id);
    return c.json({ data: { sessions } });
  });

  router.delete("/sessions/:id", requireAuth, async (c) => {
    const user = c.get("user");
    const sessionId = c.req.param("id");
    await getService(c).revokeSession(user.id, sessionId);
    return c.json({ data: { message: "Session revoked." } });
  });

  router.post("/forgot-password", async (c) => {
    return c.json(
      {
        error: {
          code: "FEATURE_DISABLED",
          message: "Password reset email delivery is not available.",
        },
      },
      501,
    );
  });

  router.post("/reset-password", async (c) => {
    const input = parse(resetPasswordRequestSchema, await readJson(c));
    const result = await getService(c).resetPassword(input);
    return c.json({ data: result });
  });

  return router;
}
