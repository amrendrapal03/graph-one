import { PrismaAuthRepository } from "./prisma-repository.js";
import { createAuthRoutes } from "./routes.js";
import { AuthService } from "./service.js";
import { NoopNotification } from "./notification.js";

export function buildAuthModule() {
  return createAuthRoutes(
    (c) => new AuthService(new PrismaAuthRepository(c.var.prisma)),
  );
}

export { AuthService } from "./service.js";
export { PrismaAuthRepository } from "./prisma-repository.js";
export { NoopNotification } from "./notification.js";
export type { AuthRepository } from "./repository.js";
export type { AuthNotification } from "./notification.js";
export type { RegisterRequest, LoginRequest, ForgotPasswordRequest, ResetPasswordRequest, AuthUserResponse } from "./contracts.js";
