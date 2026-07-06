import { PrismaAuthRepository } from "./prisma-repository.js";
import { createAuthRoutes } from "./routes.js";
import { AuthService } from "./service.js";
import { NoopNotification } from "./notification.js";
import { BrevoNotification } from "./brevo-notification.js";

export function buildAuthModule() {
  return createAuthRoutes((c) => {
    const repository = new PrismaAuthRepository(c.var.prisma);

    const { BREVO_API_KEY, BREVO_SENDER_EMAIL, BREVO_SENDER_NAME } = c.env;
    if (BREVO_API_KEY && BREVO_SENDER_EMAIL && BREVO_SENDER_NAME) {
      const notification = new BrevoNotification(
        BREVO_API_KEY,
        BREVO_SENDER_EMAIL,
        BREVO_SENDER_NAME,
      );
      return new AuthService(repository, notification);
    }

    return new AuthService(repository);
  });
}

export { AuthService } from "./service.js";
export { PrismaAuthRepository } from "./prisma-repository.js";
export { NoopNotification } from "./notification.js";
export type { AuthRepository } from "./repository.js";
export type { AuthNotification } from "./notification.js";
export type { RegisterRequest, LoginRequest, ForgotPasswordRequest, ResetPasswordRequest, AuthUserResponse } from "./contracts.js";
