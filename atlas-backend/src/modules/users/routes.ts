import { Hono } from "hono";
import { z } from "zod";
import type { PrismaClient } from "@prisma/client";
import type { Env } from "../../config/db.js";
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

  router.get("/:id", async (c) => {
    const { id } = parse(userIdParamsSchema, { id: c.req.param("id") });
    const data = await getService(c).getUser(id);
    return c.json({ data });
  });

  router.patch("/:id", async (c) => {
    const { id } = parse(userIdParamsSchema, { id: c.req.param("id") });
    const body = await c.req.json();
    const input = parse(updateUserSchema, body);
    const data = await getService(c).updateUser(id, input);
    return c.json({ data });
  });

  return router;
}
