import { afterEach, describe, expect, it, vi } from "vitest";
import { Hono } from "hono";
import type { PrismaClient } from "@prisma/client";
import type {
  UserRepository,
  UserRecord,
} from "../src/modules/users/repository.js";
import { UsersService } from "../src/modules/users/service.js";
import { createUsersRoutes } from "../src/modules/users/routes.js";
import { ModuleError } from "../src/modules/admin-review/errors.js";
import type { Env } from "../src/config/db.js";

type AdminListResponse = {
  data: UserRecord[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
};

type AdminErrorResponse = {
  error: string;
  message: string;
};

const now = new Date();
const future = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

const testEnv: Env = {
  DATABASE_URL: "postgresql://test:test@localhost:5432/test",
  ADMIN_TOKEN: "test-admin-token",
  INGESTION_TOKEN: "test-ingestion-token",
};

function userRecord(overrides: Partial<UserRecord> = {}): UserRecord {
  return {
    id: "user-1",
    email: "alice@example.com",
    name: "Alice",
    imageUrl: undefined,
    role: "USER",
    plan: "FREE",
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}

function mockPrismaUser(overrides: Record<string, unknown> = {}) {
  return {
    id: "user-1",
    email: "alice@example.com",
    passwordHash: null,
    name: "Alice",
    imageUrl: null,
    role: "USER",
    plan: "FREE",
    createdAt: now,
    ...overrides,
  };
}

function mockPrismaSession(overrides: Record<string, unknown> = {}) {
  return {
    id: "session-1",
    userId: "user-1",
    tokenHash: "test-hash",
    expiresAt: future,
    createdAt: now,
    ...overrides,
  };
}

function mockPrisma(session?: Record<string, unknown>, user?: Record<string, unknown>) {
  const sessionRow = session ?? mockPrismaSession();
  const userRow = user ?? mockPrismaUser();
  return {
    session: {
      findUnique: vi.fn(async () => sessionRow),
      delete: vi.fn(async () => sessionRow),
    },
    user: {
      findUnique: vi.fn(async () => userRow),
    },
  } as unknown as PrismaClient;
}

function mockUsersService(): UserRepository & { service: UsersService } {
  const repo: UserRepository = {
    findById: vi.fn(async () => userRecord()),
    update: vi.fn(async (_id, input) => userRecord(input)),
    listUsers: vi.fn(async () => ({
      items: [],
      total: 0,
      page: 1,
      limit: 20,
    })),
  };
  return { ...repo, service: new UsersService(repo) };
}

type AppEnv = { Bindings: Env; Variables: { prisma: PrismaClient; user: any } };

function buildTestApp(prisma: PrismaClient, service: UsersService) {
  const routes = createUsersRoutes(() => service);

  const app = new Hono<AppEnv>();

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
        error.statusCode as any,
      );
    }
    throw error;
  });

  // Inject mock Prisma (used by requireAuth middleware)
  app.use("*", async (c, next) => {
    c.set("prisma" as any, prisma);
    await next();
  });

  app.route("/api/v1/users", routes);
  return app;
}

function request(
  app: ReturnType<typeof buildTestApp>,
  path: string,
  init?: RequestInit,
) {
  return app.request(path, init, testEnv);
}

describe("users routes", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("unauthorized update returns 401", async () => {
    const prisma = mockPrisma();
    const { service } = mockUsersService();
    const app = buildTestApp(prisma, service);

    const response = await request(app, "/api/v1/users/user-1", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Updated" }),
    });

    expect(response.status).toBe(401);
    const body = (await response.json()) as any;
    expect(body.error.code).toBe("UNAUTHORIZED");
  });

  it("self update returns success", async () => {
    const prisma = mockPrisma();
    const { service } = mockUsersService();
    const app = buildTestApp(prisma, service);

    const response = await request(app, "/api/v1/users/user-1", {
      method: "PATCH",
      headers: {
        Authorization: "Bearer valid-token",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: "Updated Alice" }),
    });

    expect(response.status).toBe(200);
    const body = (await response.json()) as any;
    expect(body.data.name).toBe("Updated Alice");
  });

  it("admin updating another user returns success", async () => {
    const prisma = mockPrisma(
      mockPrismaSession({ userId: "admin-1" }),
      mockPrismaUser({ id: "admin-1", email: "admin@example.com", role: "ADMIN" }),
    );
    const { service } = mockUsersService();
    const app = buildTestApp(prisma, service);

    const response = await request(app, "/api/v1/users/user-1", {
      method: "PATCH",
      headers: {
        Authorization: "Bearer admin-token",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: "Admin Updated" }),
    });

    expect(response.status).toBe(200);
    const body = (await response.json()) as any;
    expect(body.data.name).toBe("Admin Updated");
  });

  it("non-admin updating another user returns 403", async () => {
    const prisma = mockPrisma(
      mockPrismaSession({ userId: "other-user" }),
      mockPrismaUser({ id: "other-user", email: "other@example.com", role: "USER" }),
    );
    const { service } = mockUsersService();
    const app = buildTestApp(prisma, service);

    const response = await request(app, "/api/v1/users/user-1", {
      method: "PATCH",
      headers: {
        Authorization: "Bearer other-token",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: "Hacked" }),
    });

    expect(response.status).toBe(403);
    const body = (await response.json()) as any;
    expect(body.error.code).toBe("FORBIDDEN");
  });

  it("valid ADMIN_TOKEN returns 200 with users", async () => {
    const prisma = mockPrisma();
    const sampleUser = userRecord();
    const repo: UserRepository = {
      findById: vi.fn(async () => userRecord()),
      update: vi.fn(async (_id, input) => userRecord(input)),
      listUsers: vi.fn(async () => ({
        items: [sampleUser],
        total: 1,
        page: 1,
        limit: 20,
      })),
    };
    const service = new UsersService(repo);
    const app = buildTestApp(prisma, service);

    const response = await request(app, "/api/v1/users/admin", {
      headers: { Authorization: "Bearer test-admin-token" },
    });

    expect(response.status).toBe(200);
    const body = (await response.json()) as AdminListResponse;
    expect(body.data).toHaveLength(1);
    expect(body.data[0]!.id).toBe("user-1");
    expect(body.pagination).toBeDefined();
    expect(body.pagination.page).toBe(1);
    expect(body.pagination.limit).toBe(20);
    expect(body.pagination.total).toBe(1);
    expect(body.pagination.pages).toBe(1);
  });

  it("missing Authorization header returns 401", async () => {
    const prisma = mockPrisma();
    const { service } = mockUsersService();
    const app = buildTestApp(prisma, service);

    const response = await request(app, "/api/v1/users/admin");

    expect(response.status).toBe(401);
    const body = (await response.json()) as AdminErrorResponse;
    expect(body.error).toBe("UNAUTHORIZED");
  });

  it("invalid ADMIN_TOKEN returns 403", async () => {
    const prisma = mockPrisma();
    const { service } = mockUsersService();
    const app = buildTestApp(prisma, service);

    const response = await request(app, "/api/v1/users/admin", {
      headers: { Authorization: "Bearer wrong-token" },
    });

    expect(response.status).toBe(403);
    const body = (await response.json()) as AdminErrorResponse;
    expect(body.error).toBe("FORBIDDEN");
  });
});
