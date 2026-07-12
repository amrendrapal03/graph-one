import type { AlertCondition, CreateAlertInput, ListAlertsQuery, UpdateAlertInput } from "./contracts.js";

export interface AlertRecord {
  id: string;
  userId: string;
  name?: string | undefined;
  enabled: boolean;
  conditions: AlertCondition[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ListAlertsResult {
  items: AlertRecord[];
  total: number;
  page: number;
  limit: number;
}

export interface AlertRepository {
  findById(userId: string, id: string): Promise<AlertRecord | null>;
  listByUserId(userId: string, query: ListAlertsQuery): Promise<ListAlertsResult>;
  create(userId: string, input: CreateAlertInput): Promise<AlertRecord>;
  update(id: string, input: UpdateAlertInput): Promise<AlertRecord>;
  delete(userId: string, id: string): Promise<void>;
}
