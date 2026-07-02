import type { PrismaClient } from "@prisma/client";
import type { UpdateUserInput, UserPlan, UserRole } from "./contracts.js";
import type { ListUsersQuery } from "./contracts.js";
import type { UserRepository, UserRecord, ListUsersResult } from "./repository.js";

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

  async listUsers(query: ListUsersQuery): Promise<ListUsersResult> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const skip = (page - 1) * limit;

    const where = {
      ...(query.search
        ? {
            OR: [
              { name: { contains: query.search, mode: "insensitive" as const } },
              { email: { contains: query.search, mode: "insensitive" as const } },
            ],
          }
        : {}),
      ...(query.role ? { role: query.role } : {}),
      ...(query.plan ? { plan: query.plan } : {}),
    };

    const [rows, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      this.prisma.user.count({ where }),
    ]);

    const items = rows.map(mapUser);

    return { items, total, page, limit };
  }
}
