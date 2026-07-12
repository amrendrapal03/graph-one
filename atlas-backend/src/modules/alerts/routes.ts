import { Hono } from "hono";
import { z } from "zod";
import type { PrismaClient } from "@prisma/client";
import type { Env } from "../../config/db.js";
import { requireAuth } from "../auth/auth.middleware.js";
import {
  alertIdParamsSchema,
  createAlertSchema,
  listAlertsQuerySchema,
  updateAlertSchema,
} from "./contracts.js";
import { AlertValidationError } from "./errors.js";
import type { AlertsService } from "./service.js";

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient; user: { id: string; role: string } } };
type ServiceFactory = (c: { var: { prisma: PrismaClient } }) => AlertsService;

function parse<TSchema extends z.ZodTypeAny>(
  schema: TSchema,
  input: unknown,
): z.infer<TSchema> {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new AlertValidationError(result.error.flatten().fieldErrors);
  }
  return result.data as z.infer<TSchema>;
}

export function createAlertsRoutes(getService: ServiceFactory): Hono<AppEnv> {
  const router = new Hono<AppEnv>();

  router.get("/", requireAuth, async (c) => {
    const user = c.get("user");
    const query = parse(listAlertsQuerySchema, c.req.query());
    const result = await getService(c).listAlerts(user.id, query);
    return c.json({
      data: result.items,
      pagination: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        pages: Math.ceil(result.total / result.limit),
      },
    });
  });

  router.get("/:id", requireAuth, async (c) => {
    const user = c.get("user");
    const { id } = parse(alertIdParamsSchema, { id: c.req.param("id") });
    const data = await getService(c).getAlert(user.id, id);
    return c.json({ data });
  });

  router.post("/", requireAuth, async (c) => {
    const user = c.get("user");
    const body = await c.req.json();
    const input = parse(createAlertSchema, body);
    const data = await getService(c).createAlert(user.id, input);
    return c.json({ data }, 201);
  });

  router.patch("/:id", requireAuth, async (c) => {
    const user = c.get("user");
    const { id } = parse(alertIdParamsSchema, { id: c.req.param("id") });
    const body = await c.req.json();
    const input = parse(updateAlertSchema, body);
    const data = await getService(c).updateAlert(user.id, id, input);
    return c.json({ data });
  });

  router.delete("/:id", requireAuth, async (c) => {
    const user = c.get("user");
    const { id } = parse(alertIdParamsSchema, { id: c.req.param("id") });
    await getService(c).deleteAlert(user.id, id);
    return c.json({ data: { message: "Alert deleted." } });
  });

  return router;
}
