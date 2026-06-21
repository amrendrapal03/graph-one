import type { PrismaClient } from "@prisma/client";
import type {
  AuthRepository,
  CreateSessionData,
  CreateUserData,
  SessionRecord,
  UserRecord,
} from "./repository.js";

function mapUser(row: {
  id: string;
  email: string;
  passwordHash: string | null;
  name: string | null;
  imageUrl: string | null;
  role: string;
  plan: string;
  createdAt: Date;
}): UserRecord {
  return {
    id: row.id,
    email: row.email,
    passwordHash: row.passwordHash,
    name: row.name,
    imageUrl: row.imageUrl,
    role: row.role as UserRecord["role"],
    plan: row.plan as UserRecord["plan"],
    createdAt: row.createdAt,
  };
}

function mapSession(row: {
  id: string;
  userId: string;
  tokenHash: string;
  expiresAt: Date;
  createdAt: Date;
}): SessionRecord {
  return {
    id: row.id,
    userId: row.userId,
    tokenHash: row.tokenHash,
    expiresAt: row.expiresAt,
    createdAt: row.createdAt,
  };
}

export class PrismaAuthRepository implements AuthRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findUserByEmail(email: string): Promise<UserRecord | null> {
    const row = await this.prisma.user.findUnique({ where: { email } });
    return row ? mapUser(row) : null;
  }

  async findUserById(id: string): Promise<UserRecord | null> {
    const row = await this.prisma.user.findUnique({ where: { id } });
    return row ? mapUser(row) : null;
  }

  async createUser(data: CreateUserData): Promise<UserRecord> {
    const row = await this.prisma.user.create({
      data: {
        email: data.email,
        passwordHash: data.passwordHash,
      },
    });
    return mapUser(row);
  }

  async createSession(data: CreateSessionData): Promise<SessionRecord> {
    const row = await this.prisma.session.create({
      data: {
        userId: data.userId,
        tokenHash: data.tokenHash,
        expiresAt: data.expiresAt,
      },
    });
    return mapSession(row);
  }

  async findSessionByTokenHash(tokenHash: string): Promise<SessionRecord | null> {
    const row = await this.prisma.session.findUnique({ where: { tokenHash } });
    return row ? mapSession(row) : null;
  }

  async findSessionById(id: string): Promise<SessionRecord | null> {
    const row = await this.prisma.session.findUnique({ where: { id } });
    return row ? mapSession(row) : null;
  }

  async listSessionsByUserId(userId: string): Promise<SessionRecord[]> {
    const rows = await this.prisma.session.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
    return rows.map(mapSession);
  }

  async deleteSession(id: string): Promise<void> {
    await this.prisma.session.delete({ where: { id } });
  }
}
