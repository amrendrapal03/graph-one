import type { PrismaClient } from "@prisma/client";
import type { UpdateUserInput, UserPlan, UserRole } from "./contracts.js";
import type { UserRepository, UserRecord } from "./repository.js";

function mapUser(row: {
  id: string;
  email: string;
  name: string | null;
  imageUrl: string | null;
  role: string;
  plan: string;
  createdAt: Date;
  updatedAt: Date;
}): UserRecord {
  return {
    id: row.id,
    email: row.email,
    ...(row.name === null ? {} : { name: row.name }),
    ...(row.imageUrl === null ? {} : { imageUrl: row.imageUrl }),
    role: row.role as UserRole,
    plan: row.plan as UserPlan,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export class PrismaUsersRepository implements UserRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findById(id: string): Promise<UserRecord | null> {
    const row = await this.prisma.user.findUnique({ where: { id } });
    return row ? mapUser(row) : null;
  }

  async update(id: string, input: UpdateUserInput): Promise<UserRecord> {
    const row = await this.prisma.user.update({
      where: { id },
      data: {
        ...(input.name === undefined ? {} : { name: input.name }),
        ...(input.imageUrl === undefined ? {} : { imageUrl: input.imageUrl }),
      },
    });
    return mapUser(row);
  }
}
