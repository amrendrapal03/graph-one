import { PrismaAdminReviewRepository } from "./prisma-repository.js";
import { createAdminReviewRoutes } from "./routes.js";
import { AdminReviewService } from "./service.js";

export function buildAdminReviewModule() {
  return createAdminReviewRoutes(
    (c) => new AdminReviewService(new PrismaAdminReviewRepository(c.var.prisma)),
  );
}

export { AdminReviewService } from "./service.js";
export { PrismaAdminReviewRepository } from "./prisma-repository.js";
export type { AdminReviewRepository } from "./repository.js";
export type { CreateSourceClaimInput } from "./contracts.js";
