import type { Context } from "hono";
import type { PrismaClient } from "@prisma/client";
import type { Env } from "../../config/db.js";
import { ModuleError } from "./errors.js";

export type AdminReviewContext = Context<{
  Bindings: Env;
  Variables: { prisma: PrismaClient };
}>;

function readHeader(c: AdminReviewContext, name: string): string | undefined {
  return c.req.header(name) ?? undefined;
}

function readBearerToken(c: AdminReviewContext): string | undefined {
  const authorization = readHeader(c, "authorization");
  if (!authorization?.startsWith("Bearer ")) {
    return undefined;
  }

  const token = authorization.slice("Bearer ".length).trim();
  return token.length > 0 ? token : undefined;
}

async function tokensMatch(actual: string, expected: string): Promise<boolean> {
  const encoder = new TextEncoder();
  const [actualDigest, expectedDigest] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(actual)),
    crypto.subtle.digest("SHA-256", encoder.encode(expected)),
  ]);

  const actualBytes = new Uint8Array(actualDigest);
  const expectedBytes = new Uint8Array(expectedDigest);
  let difference = 0;

  for (let index = 0; index < actualBytes.length; index += 1) {
    difference |= actualBytes[index]! ^ expectedBytes[index]!;
  }

  return difference === 0;
}

async function requireToken(
  c: AdminReviewContext,
  configuredToken: string | undefined,
  tokenName: "ADMIN_TOKEN" | "INGESTION_TOKEN",
): Promise<void> {
  if (!configuredToken) {
    throw new ModuleError(
      500,
      "AUTH_NOT_CONFIGURED",
      `${tokenName} is not configured on the server.`,
    );
  }

  const providedToken = readBearerToken(c);
  if (!providedToken) {
    throw new ModuleError(
      401,
      "AUTH_REQUIRED",
      "Send a Bearer token in the Authorization header.",
    );
  }

  if (!(await tokensMatch(providedToken, configuredToken))) {
    throw new ModuleError(403, "INVALID_TOKEN", "The supplied token is invalid.");
  }
}

export async function getIngestionActorId(c: AdminReviewContext): Promise<string> {
  await requireToken(c, c.env.INGESTION_TOKEN, "INGESTION_TOKEN");

  const actorId = readHeader(c, "x-actor-id");
  if (!actorId) {
    throw new ModuleError(
      400,
      "ACTOR_REQUIRED",
      "Send x-actor-id to identify the ingestion worker in the audit trail.",
    );
  }

  return actorId;
}

export async function getAdminActorId(c: AdminReviewContext): Promise<string> {
  await requireToken(c, c.env.ADMIN_TOKEN, "ADMIN_TOKEN");

  const actorId = readHeader(c, "x-admin-id");
  if (!actorId) {
    throw new ModuleError(
      400,
      "ADMIN_ACTOR_REQUIRED",
      "Send x-admin-id to identify the administrator in the audit trail.",
    );
  }

  return actorId;
}
