import type { RegisterRequest, LoginRequest, AuthUserResponse, ForgotPasswordRequest, ResetPasswordRequest } from "./contracts.js";
import {
  UserAlreadyExistsError,
  InvalidCredentialsError,
  UnauthorizedError,
  InvalidResetTokenError,
} from "./errors.js";
import type { AuthRepository, UserRecord } from "./repository.js";
import type { AuthNotification } from "./notification.js";
import { NoopNotification } from "./notification.js";
import {
  hashPassword,
  verifyPassword,
  generateSessionToken,
  hashSessionToken,
  generatePasswordResetToken,
  hashPasswordResetToken,
} from "./utils.js";

const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

function toUserResponse(user: UserRecord): AuthUserResponse {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    imageUrl: user.imageUrl,
    role: user.role,
    plan: user.plan,
    createdAt: user.createdAt,
  };
}

export class AuthService {
  private readonly notification: AuthNotification;

  constructor(
    private readonly repository: AuthRepository,
    notification?: AuthNotification,
  ) {
    this.notification = notification ?? new NoopNotification();
  }

  async register(input: RegisterRequest): Promise<{
    user: AuthUserResponse;
    sessionToken: string;
    expiresAt: Date;
  }> {
    const existing = await this.repository.findUserByEmail(input.email);
    if (existing) {
      throw new UserAlreadyExistsError(input.email);
    }

    const passwordHash = await hashPassword(input.password);
    const user = await this.repository.createUser({
      email: input.email,
      passwordHash,
    });

    const sessionToken = generateSessionToken();
    const tokenHash = await hashSessionToken(sessionToken);
    const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);

    await this.repository.createSession({
      userId: user.id,
      tokenHash,
      expiresAt,
    });

    return {
      user: toUserResponse(user),
      sessionToken,
      expiresAt,
    };
  }

  async login(input: LoginRequest): Promise<{
    user: AuthUserResponse;
    sessionToken: string;
    expiresAt: Date;
  }> {
    const user = await this.repository.findUserByEmail(input.email);
    if (!user || !user.passwordHash) {
      throw new InvalidCredentialsError();
    }

    const valid = await verifyPassword(input.password, user.passwordHash);
    if (!valid) {
      throw new InvalidCredentialsError();
    }

    const sessionToken = generateSessionToken();
    const tokenHash = await hashSessionToken(sessionToken);
    const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);

    await this.repository.createSession({
      userId: user.id,
      tokenHash,
      expiresAt,
    });

    return {
      user: toUserResponse(user),
      sessionToken,
      expiresAt,
    };
  }

  async logout(sessionToken: string): Promise<void> {
    const tokenHash = await hashSessionToken(sessionToken);
    const session = await this.repository.findSessionByTokenHash(tokenHash);
    if (session) {
      await this.repository.deleteSession(session.id);
    }
  }

  async getMe(sessionToken: string): Promise<AuthUserResponse> {
    const user = await this.resolveUser(sessionToken);
    return toUserResponse(user);
  }

  async resolveUser(sessionToken: string): Promise<UserRecord> {
    const tokenHash = await hashSessionToken(sessionToken);
    const session = await this.repository.findSessionByTokenHash(tokenHash);

    if (!session) {
      throw new UnauthorizedError();
    }

    if (new Date() > session.expiresAt) {
      await this.repository.deleteSession(session.id);
      throw new UnauthorizedError("Session expired.");
    }

    const user = await this.repository.findUserById(session.userId);
    if (!user) {
      throw new UnauthorizedError("User not found.");
    }

    return user;
  }

  async listSessions(userId: string): Promise<{ id: string; createdAt: Date; expiresAt: Date }[]> {
    const sessions = await this.repository.listSessionsByUserId(userId);
    return sessions.map((s) => ({
      id: s.id,
      createdAt: s.createdAt,
      expiresAt: s.expiresAt,
    }));
  }

  async revokeSession(userId: string, sessionId: string): Promise<void> {
    const session = await this.repository.findSessionById(sessionId);
    if (!session || session.userId !== userId) {
      throw new UnauthorizedError("Session not found.");
    }
    await this.repository.deleteSession(sessionId);
  }

  async forgotPassword(input: ForgotPasswordRequest): Promise<{ message: string }> {
    const user = await this.repository.findUserByEmail(input.email);
    if (user) {
      const token = generatePasswordResetToken();
      const tokenHash = await hashPasswordResetToken(token);
      const expiresAt = new Date(Date.now() + 15 * 60 * 1000);
      await this.repository.createPasswordResetToken({
        userId: user.id,
        tokenHash,
        expiresAt,
      });
      await this.notification.sendPasswordReset({
        email: user.email,
        resetToken: token,
      });
    }
    return { message: "If the account exists, a reset link has been sent." };
  }

  async resetPassword(input: ResetPasswordRequest): Promise<{ message: string }> {
    const tokenHash = await hashPasswordResetToken(input.token);
    const resetToken = await this.repository.findPasswordResetTokenByHash(tokenHash);

    if (!resetToken || resetToken.usedAt !== null || new Date() > resetToken.expiresAt) {
      throw new InvalidResetTokenError();
    }

    const passwordHash = await hashPassword(input.password);
    await this.repository.updateUserPassword(resetToken.userId, passwordHash);
    await this.repository.markPasswordResetTokenUsed(resetToken.id);
    await this.repository.deleteSessionsByUserId(resetToken.userId);

    return { message: "Password has been reset successfully." };
  }
}
