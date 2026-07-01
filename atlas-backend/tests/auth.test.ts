import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { Hono } from "hono";
import type { ContentfulStatusCode } from "hono/utils/http-status";
import type { PrismaClient } from "@prisma/client";
import type {
  AuthRepository,
  UserRecord,
  SessionRecord,
  PasswordResetTokenRecord,
} from "../src/modules/auth/repository.js";
import { AuthService } from "../src/modules/auth/service.js";
import { createAuthRoutes } from "../src/modules/auth/routes.js";
import { hashPassword } from "../src/modules/auth/utils.js";
import type { AuthNotification, PasswordResetPayload } from "../src/modules/auth/notification.js";
import { ModuleError } from "../src/modules/admin-review/errors.js";
import type { Env } from "../src/config/db.js";
import { UserRole,UserPlan} from "@prisma/client";

interface SuccessResponse<T> {
  data: T;
}

interface ErrorResponse {
  error: {
    code: string;
    message?: string;
    details?: unknown;
  };
}

const FROZEN_TIME = new Date("2026-06-18T00:00:00.000Z");
let now: Date;
let future: Date;

const testEnv: Env = {
  DATABASE_URL: "postgresql://test:test@localhost:5432/test",
  ADMIN_TOKEN: "test-admin-token",
  INGESTION_TOKEN: "test-ingestion-token",
};

const TEST_PASSWORD = "securepass123";
let realPasswordHash: string;

function userRecord(overrides: Partial<UserRecord> = {}): UserRecord {
  return {
    id: "user-1",
    email: "alice@example.com",
    passwordHash: realPasswordHash,
    name: "Alice",
    imageUrl: null,
    role: UserRole.USER,
    plan: UserPlan.FREE,
    createdAt: now,
    ...overrides,
  };
}

function sessionRecord(overrides: Partial<SessionRecord> = {}): SessionRecord {
  return {
    id: "session-1",
    userId: "user-1",
    tokenHash: "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
    expiresAt: future,
    createdAt: now,
    ...overrides,
  };
}

function passwordResetTokenRecord(overrides: Partial<PasswordResetTokenRecord> = {}): PasswordResetTokenRecord {
  return {
    id: "reset-1",
    userId: "user-1",
    tokenHash: "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
    expiresAt: future,
    usedAt: null,
    createdAt: now,
    ...overrides,
  };
}

function mockRepository(): AuthRepository {
  return {
    findUserByEmail: vi.fn(async () => null),
    findUserById: vi.fn(async () => null),
    createUser: vi.fn(async (data) => ({
      id: "user-1",
      email: data.email,
      passwordHash: data.passwordHash,
      name: null,
      imageUrl: null,
      role: UserRole.USER,
      plan: UserPlan.FREE,
      createdAt: now,
    })),
    createSession: vi.fn(async (data) => ({
      id: "session-1",
      userId: data.userId,
      tokenHash: data.tokenHash,
      expiresAt: data.expiresAt,
      createdAt: now,
    })),
    findSessionByTokenHash: vi.fn(async () => null),
    findSessionById: vi.fn(async () => null),
    listSessionsByUserId: vi.fn(async () => []),
    deleteSession: vi.fn(async () => {}),
    createPasswordResetToken: vi.fn(async (data) => ({
      id: "reset-1",
      userId: data.userId,
      tokenHash: data.tokenHash,
      expiresAt: data.expiresAt,
      usedAt: null,
      createdAt: now,
    })),
    findPasswordResetTokenByHash: vi.fn(async () => null),
    markPasswordResetTokenUsed: vi.fn(async () => {}),
    updateUserPassword: vi.fn(async () => {}),
    deleteSessionsByUserId: vi.fn(async () => {}),
    consumePasswordResetToken: vi.fn(async () => false),
  };
}

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient; user: import("../src/modules/auth/repository.js").UserRecord } };

function buildTestApp(repo: AuthRepository, notification?: AuthNotification) {
  const service = new AuthService(repo, notification);
  const routes = createAuthRoutes(() => service);

  const mockPrisma = {
    session: {
      findUnique: vi.fn(async ({ where }: any) => {
        if (where.tokenHash) return repo.findSessionByTokenHash(where.tokenHash);
        if (where.id) return repo.findSessionById(where.id);
        return null;
      }),
      findMany: vi.fn(async ({ where }: any) => {
        if (where.userId) return repo.listSessionsByUserId(where.userId);
        return [];
      }),
      delete: vi.fn(async ({ where }: any) => repo.deleteSession(where.id)),
      deleteMany: vi.fn(async ({ where }: any) => repo.deleteSessionsByUserId(where.userId)),
    },
    user: {
      findUnique: vi.fn(async ({ where }: any) => {
        if (where.email) return repo.findUserByEmail(where.email);
        if (where.id) return repo.findUserById(where.id);
        return null;
      }),
      create: vi.fn(async ({ data }: any) => repo.createUser(data)),
      update: vi.fn(async ({ where, data }: any) => {
        if (data.passwordHash) await repo.updateUserPassword(where.id, data.passwordHash);
        return {};
      }),
    },
    passwordResetToken: {
      create: vi.fn(async ({ data }: any) => repo.createPasswordResetToken(data)),
      findUnique: vi.fn(async ({ where }: any) => {
        if (where.tokenHash) return repo.findPasswordResetTokenByHash(where.tokenHash);
        return null;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        if (data.usedAt) await repo.markPasswordResetTokenUsed(where.id);
        return {};
      }),
    },
  } as unknown as PrismaClient;

  const app = new Hono<AppEnv>();

  app.use("*", async (c, next) => {
    c.set("prisma", mockPrisma);
    await next();
  });

  app.onError((error, c) => {
    if (error instanceof ModuleError) {
      return c.json(
        {
          error: {
            code: error.code,
            message: error.message,
            ...(error.details === undefined ? {} : { details: error.details }),
          },
        },
        error.statusCode as ContentfulStatusCode,
      );
    }
    throw error;
  });

  app.route("/api/v1/auth", routes);
  return app;
}

function request(
  app: ReturnType<typeof buildTestApp>,
  path: string,
  init?: RequestInit,
  env: Env = testEnv,
) {
  return app.request(path, init, env);
}

describe("auth routes", () => {
  beforeAll(async () => {
    realPasswordHash = await hashPassword(TEST_PASSWORD);
  });

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(FROZEN_TIME);
    now = new Date(FROZEN_TIME.getTime());
    future = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it("register returns 201 with user and session token", async () => {
    const repo = mockRepository();
    const app = buildTestApp(repo);

    const response = await request(app, "/api/v1/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "alice@example.com", password: "securepass123" }),
    });

    expect(response.status).toBe(201);
    const body = (await response.json()) as SuccessResponse<{ user: { id: string; email: string }; sessionToken: string }>;
    expect(body.data.user.email).toBe("alice@example.com");
    expect(body.data.user.id).toBe("user-1");
    expect(typeof body.data.sessionToken).toBe("string");
    expect(body.data.sessionToken.length).toBeGreaterThan(0);
    expect(vi.mocked(repo.createUser)).toHaveBeenCalledOnce();
    expect(vi.mocked(repo.createSession)).toHaveBeenCalledOnce();
  });

  it("duplicate register returns 409 USER_ALREADY_EXISTS", async () => {
    const repo = mockRepository();
    vi.mocked(repo.findUserByEmail).mockResolvedValue(userRecord());
    const app = buildTestApp(repo);

    const response = await request(app, "/api/v1/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "alice@example.com", password: "securepass123" }),
    });

    expect(response.status).toBe(409);
    const body = (await response.json()) as ErrorResponse;
    expect(body.error.code).toBe("USER_ALREADY_EXISTS");
    expect(vi.mocked(repo.createUser)).not.toHaveBeenCalled();
  });

  it("login returns 200 with user and session token", async () => {
    const repo = mockRepository();
    vi.mocked(repo.findUserByEmail).mockResolvedValue(userRecord());
    const app = buildTestApp(repo);

    const response = await request(app, "/api/v1/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "alice@example.com", password: "securepass123" }),
    });

    expect(response.status).toBe(200);
    const body = (await response.json()) as SuccessResponse<{ user: { email: string }; sessionToken: string }>;
    expect(body.data.user.email).toBe("alice@example.com");
    expect(typeof body.data.sessionToken).toBe("string");
    expect(vi.mocked(repo.createSession)).toHaveBeenCalledOnce();
  });

  it("login with invalid password returns 401 INVALID_CREDENTIALS", async () => {
    const repo = mockRepository();
    vi.mocked(repo.findUserByEmail).mockResolvedValue(
      userRecord({
        passwordHash:
          "pbkdf2:sha256:100000:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
      }),
    );
    const app = buildTestApp(repo);

    const response = await request(app, "/api/v1/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "alice@example.com", password: "wrongpassword" }),
    });

    expect(response.status).toBe(401);
    const body = (await response.json()) as ErrorResponse;
    expect(body.error.code).toBe("INVALID_CREDENTIALS");
    expect(vi.mocked(repo.createSession)).not.toHaveBeenCalled();
  });

  it("me returns 200 with the authenticated user", async () => {
    const repo = mockRepository();
    vi.mocked(repo.findSessionByTokenHash).mockResolvedValue(sessionRecord());
    vi.mocked(repo.findUserById).mockResolvedValue(userRecord());
    const app = buildTestApp(repo);

    const response = await request(app, "/api/v1/auth/me", {
      headers: { Authorization: "Bearer test-token-for-me" },
    });

    expect(response.status).toBe(200);
    const body = (await response.json()) as SuccessResponse<{ user: { id: string; email: string } }>;
    expect(body.data.user.id).toBe("user-1");
    expect(body.data.user.email).toBe("alice@example.com");
  });

  it("logout returns 200 with success message", async () => {
    const repo = mockRepository();
    vi.mocked(repo.findSessionByTokenHash).mockResolvedValue(sessionRecord());
    const app = buildTestApp(repo);

    const response = await request(app, "/api/v1/auth/logout", {
      method: "POST",
      headers: { Authorization: "Bearer test-token-for-logout" },
    });

    expect(response.status).toBe(200);
    const body = (await response.json()) as SuccessResponse<{ message: string }>;
    expect(body.data.message).toBe("Logged out.");
    expect(vi.mocked(repo.deleteSession)).toHaveBeenCalledWith("session-1");
  });

  it("list sessions returns 200 with sessions array", async () => {
    const repo = mockRepository();
    vi.mocked(repo.findSessionByTokenHash).mockResolvedValue(sessionRecord());
    vi.mocked(repo.findUserById).mockResolvedValue(userRecord());
    vi.mocked(repo.listSessionsByUserId).mockResolvedValue([
      sessionRecord({ id: "session-1" }),
      sessionRecord({ id: "session-2", createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000) }),
    ]);
    const app = buildTestApp(repo);

    const response = await request(app, "/api/v1/auth/sessions", {
      headers: { Authorization: "Bearer test-token-for-sessions" },
    });

    expect(response.status).toBe(200);
    const body = (await response.json()) as SuccessResponse<{ sessions: Array<{ id: string; tokenHash?: string }> }>;
    expect(body.data.sessions).toHaveLength(2);
    expect(body.data.sessions[0]!.id).toBe("session-1");
    expect(body.data.sessions[1]!.id).toBe("session-2");
    expect(body.data.sessions[0]!.tokenHash).toBeUndefined();
    expect(vi.mocked(repo.listSessionsByUserId)).toHaveBeenCalledWith("user-1");
  });

  it("revoke own session returns 200", async () => {
    const repo = mockRepository();
    vi.mocked(repo.findSessionByTokenHash).mockResolvedValue(sessionRecord());
    vi.mocked(repo.findUserById).mockResolvedValue(userRecord());
    vi.mocked(repo.findSessionById).mockResolvedValue(sessionRecord({ id: "session-2" }));
    const app = buildTestApp(repo);

    const response = await request(app, "/api/v1/auth/sessions/session-2", {
      method: "DELETE",
      headers: { Authorization: "Bearer test-token-for-revoke" },
    });

    expect(response.status).toBe(200);
    const body = (await response.json()) as SuccessResponse<{ message: string }>;
    expect(body.data.message).toBe("Session revoked.");
    expect(vi.mocked(repo.deleteSession)).toHaveBeenCalledWith("session-2");
  });

  it("revoke non-existent session returns 401", async () => {
    const repo = mockRepository();
    vi.mocked(repo.findSessionByTokenHash).mockResolvedValue(sessionRecord());
    vi.mocked(repo.findUserById).mockResolvedValue(userRecord());
    vi.mocked(repo.findSessionById).mockResolvedValue(null);
    const app = buildTestApp(repo);

    const response = await request(app, "/api/v1/auth/sessions/non-existent", {
      method: "DELETE",
      headers: { Authorization: "Bearer test-token-for-revoke" },
    });

    expect(response.status).toBe(401);
    const body = (await response.json()) as ErrorResponse;
    expect(body.error.code).toBe("UNAUTHORIZED");
  });

  it("revoke another user's session returns 401", async () => {
    const repo = mockRepository();
    vi.mocked(repo.findSessionByTokenHash).mockResolvedValue(sessionRecord());
    vi.mocked(repo.findUserById).mockResolvedValue(userRecord());
    vi.mocked(repo.findSessionById).mockResolvedValue(
      sessionRecord({ id: "session-other", userId: "user-other" }),
    );
    const app = buildTestApp(repo);

    const response = await request(app, "/api/v1/auth/sessions/session-other", {
      method: "DELETE",
      headers: { Authorization: "Bearer test-token-for-revoke" },
    });

    expect(response.status).toBe(401);
    const body = (await response.json()) as ErrorResponse;
    expect(body.error.code).toBe("UNAUTHORIZED");
  });

  it("forgot password existing user returns 200", async () => {
    const repo = mockRepository();
    vi.mocked(repo.findUserByEmail).mockResolvedValue(userRecord());
    const notification: AuthNotification = {
      sendPasswordReset: vi.fn(async () => {}),
    };
    const app = buildTestApp(repo, notification);

    const response = await request(app, "/api/v1/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "alice@example.com" }),
    });

    expect(response.status).toBe(200);
    const body = (await response.json()) as SuccessResponse<{ message: string }>;
    expect(body.data.message).toBe("If the account exists, a reset link has been sent.");
    expect(vi.mocked(repo.createPasswordResetToken)).toHaveBeenCalledOnce();
    expect(vi.mocked(notification.sendPasswordReset)).toHaveBeenCalledOnce();
    const payload = vi.mocked(notification.sendPasswordReset).mock.calls[0]![0];
    expect(payload.email).toBe("alice@example.com");
    expect(typeof payload.resetToken).toBe("string");
    expect(payload.resetToken.length).toBeGreaterThan(0);
  });

  it("forgot password non-existing user returns 200", async () => {
    const repo = mockRepository();
    const notification: AuthNotification = {
      sendPasswordReset: vi.fn(async () => {}),
    };
    const app = buildTestApp(repo, notification);

    const response = await request(app, "/api/v1/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "unknown@example.com" }),
    });

    expect(response.status).toBe(200);
    const body = (await response.json()) as SuccessResponse<{ message: string }>;
    expect(body.data.message).toBe("If the account exists, a reset link has been sent.");
    expect(vi.mocked(repo.createPasswordResetToken)).not.toHaveBeenCalled();
    expect(vi.mocked(notification.sendPasswordReset)).not.toHaveBeenCalled();
  });

  it("reset password success returns 200", async () => {
    const repo = mockRepository();
    vi.mocked(repo.findPasswordResetTokenByHash).mockResolvedValue(passwordResetTokenRecord());
    vi.mocked(repo.consumePasswordResetToken).mockResolvedValue(true);
    const app = buildTestApp(repo);

    const response = await request(app, "/api/v1/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: "valid-token", password: "newpassword123" }),
    });

    expect(response.status).toBe(200);
    const body = (await response.json()) as SuccessResponse<{ message: string }>;
    expect(body.data.message).toBe("Password has been reset successfully.");
    expect(vi.mocked(repo.consumePasswordResetToken)).toHaveBeenCalledWith(
      "reset-1",
      "user-1",
      expect.any(String),
    );
  });

  it("reset password invalid token returns 400", async () => {
    const repo = mockRepository();
    const app = buildTestApp(repo);

    const response = await request(app, "/api/v1/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: "invalid-token", password: "newpassword123" }),
    });

    expect(response.status).toBe(400);
    const body = (await response.json()) as ErrorResponse;
    expect(body.error.code).toBe("INVALID_RESET_TOKEN");
    expect(vi.mocked(repo.consumePasswordResetToken)).not.toHaveBeenCalled();
  });

  it("reset password expired token returns 400", async () => {
    const repo = mockRepository();
    vi.mocked(repo.findPasswordResetTokenByHash).mockResolvedValue(
      passwordResetTokenRecord({ expiresAt: new Date(now.getTime() - 1000) }),
    );
    const app = buildTestApp(repo);

    const response = await request(app, "/api/v1/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: "expired-token", password: "newpassword123" }),
    });

    expect(response.status).toBe(400);
    const body = (await response.json()) as ErrorResponse;
    expect(body.error.code).toBe("INVALID_RESET_TOKEN");
    expect(vi.mocked(repo.consumePasswordResetToken)).not.toHaveBeenCalled();
  });

  it("reset password already used token returns 400", async () => {
    const repo = mockRepository();
    vi.mocked(repo.findPasswordResetTokenByHash).mockResolvedValue(
      passwordResetTokenRecord({ usedAt: new Date(now.getTime()) }),
    );
    const app = buildTestApp(repo);

    const response = await request(app, "/api/v1/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: "used-token", password: "newpassword123" }),
    });

    expect(response.status).toBe(400);
    const body = (await response.json()) as ErrorResponse;
    expect(body.error.code).toBe("INVALID_RESET_TOKEN");
    expect(vi.mocked(repo.consumePasswordResetToken)).not.toHaveBeenCalled();
  });

  it("reset password revokes all sessions", async () => {
    const repo = mockRepository();
    vi.mocked(repo.findPasswordResetTokenByHash).mockResolvedValue(passwordResetTokenRecord());
    vi.mocked(repo.consumePasswordResetToken).mockResolvedValue(true);
    const app = buildTestApp(repo);

    await request(app, "/api/v1/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: "valid-token", password: "newpassword123" }),
    });

    expect(vi.mocked(repo.consumePasswordResetToken)).toHaveBeenCalledWith(
      "reset-1",
      "user-1",
      expect.any(String),
    );
  });
});
