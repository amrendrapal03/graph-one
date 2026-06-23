import { Hono } from "hono";
import { z } from "zod";
import type { PrismaClient } from "@prisma/client";
import type { Env } from "../../config/db.js";
import { requireAuth } from "../auth/auth.middleware.js";
import { userIdParamsSchema, updateUserSchema } from "./contracts.js";
import { UserNotFoundError } from "./errors.js";
import type { UsersService } from "./service.js";

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient } };
type ServiceFactory = (c: { var: { prisma: PrismaClient } }) => UsersService;

function parse<TSchema extends z.ZodTypeAny>(
  schema: TSchema,
  input: unknown,
): z.infer<TSchema> {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new Error(
      `Validation error: ${result.error.flatten().fieldErrors}`,
    );
  }
  return result.data as z.infer<TSchema>;
}

export function createUsersRoutes(getService: ServiceFactory): Hono<AppEnv> {
  const router = new Hono<AppEnv>();

  router.get("/:id", requireAuth, async (c) => {
    const { id } = parse(userIdParamsSchema, { id: c.req.param("id") });
    const data = await getService(c).getUser(id);
    const caller = c.get("user");
    const isSelf = caller.id === id;
    const isAdmin = caller.role === "ADMIN";
    if (!isSelf && !isAdmin) {
      const { email, ...publicFields } = data as typeof data & { email: string };
      return c.json({ data: publicFields });
    }
    return c.json({ data });
  });

  router.patch("/:id", requireAuth, async (c) => {
    const { id } = parse(userIdParamsSchema, { id: c.req.param("id") });
    const caller = c.get("user");
    if (caller.id !== id && caller.role !== "ADMIN") {
      return c.json(
        {
          error: {
            code: "FORBIDDEN",
            message: "You can only update your own profile.",
          },
        },
        403,
      );
    }
    const body = await c.req.json();
    const input = parse(updateUserSchema, body);
    const data = await getService(c).updateUser(id, input);
    return c.json({ data });
  });

  return router;
}
