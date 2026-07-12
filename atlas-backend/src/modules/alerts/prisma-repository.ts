import type { PrismaClient } from "@prisma/client";
import type { AlertCondition, CreateAlertInput, ListAlertsQuery, UpdateAlertInput } from "./contracts.js";
import type { AlertRepository, AlertRecord, ListAlertsResult } from "./repository.js";

function mapAlert(row: {
  id: string;
  userId: string;
  name: string | null;
  enabled: boolean;
  conditions: unknown;
  createdAt: Date;
  updatedAt: Date;
}): AlertRecord {
  return {
    id: row.id,
    userId: row.userId,
    ...(row.name === null ? {} : { name: row.name }),
    enabled: row.enabled,
    conditions: row.conditions as AlertCondition[],
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export class PrismaAlertsRepository implements AlertRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findById(userId: string, id: string): Promise<AlertRecord | null> {
    const row = await this.prisma.alert.findFirst({
      where: { id, userId },
    });
    return row ? mapAlert(row) : null;
  }

  async listByUserId(userId: string, query: ListAlertsQuery): Promise<ListAlertsResult> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const skip = (page - 1) * limit;

    const where = { userId };

    const [rows, total] = await Promise.all([
      this.prisma.alert.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      this.prisma.alert.count({ where }),
    ]);

    const items = rows.map(mapAlert);

    return { items, total, page, limit };
  }

  async create(userId: string, input: CreateAlertInput): Promise<AlertRecord> {
    const row = await this.prisma.alert.create({
      data: {
        userId,
        ...(input.name === undefined ? {} : { name: input.name }),
        conditions: input.conditions,
      },
    });
    return mapAlert(row);
  }

  async update(id: string, input: UpdateAlertInput): Promise<AlertRecord> {
    const row = await this.prisma.alert.update({
      where: { id },
      data: {
        ...(input.name === undefined ? {} : { name: input.name }),
        ...(input.enabled === undefined ? {} : { enabled: input.enabled }),
        ...(input.conditions === undefined ? {} : { conditions: input.conditions }),
      },
    });
    return mapAlert(row);
  }

  async delete(userId: string, id: string): Promise<void> {
    await this.prisma.alert.deleteMany({
      where: { id, userId },
    });
  }
}
