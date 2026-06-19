import { PrismaAuthRepository } from "./prisma-repository.js";
import { createAuthRoutes } from "./routes.js";
import { AuthService } from "./service.js";

export function buildAuthModule() {
  return createAuthRoutes(
    (c) => new AuthService(new PrismaAuthRepository(c.var.prisma)),
  );
}

export { AuthService } from "./service.js";
export { PrismaAuthRepository } from "./prisma-repository.js";
export type { AuthRepository } from "./repository.js";
export type { RegisterRequest, LoginRequest, AuthUserResponse } from "./contracts.js";
