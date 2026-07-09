import { PrismaAlertsRepository } from "./prisma-repository.js";
import { createAlertsRoutes } from "./routes.js";
import { AlertsService } from "./service.js";

export function buildAlertsModule() {
  return createAlertsRoutes(
    (c) => new AlertsService(new PrismaAlertsRepository(c.var.prisma)),
  );
}

export { AlertsService } from "./service.js";
export { PrismaAlertsRepository } from "./prisma-repository.js";
export type { AlertRepository } from "./repository.js";
export type { CreateAlertInput, UpdateAlertInput, ListAlertsQuery } from "./contracts.js";
