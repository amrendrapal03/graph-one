import type { CreateAlertInput, ListAlertsQuery, UpdateAlertInput } from "./contracts.js";
import { AlertNotFoundError } from "./errors.js";
import type { AlertRepository, AlertRecord, ListAlertsResult } from "./repository.js";

export class AlertsService {
  constructor(private readonly repository: AlertRepository) {}

  async listAlerts(userId: string, query: ListAlertsQuery): Promise<ListAlertsResult> {
    return this.repository.listByUserId(userId, query);
  }

  async getAlert(userId: string, id: string): Promise<AlertRecord> {
    const alert = await this.repository.findById(userId, id);
    if (!alert) {
      throw new AlertNotFoundError(id);
    }
    return alert;
  }

  async createAlert(userId: string, input: CreateAlertInput): Promise<AlertRecord> {
    return this.repository.create(userId, input);
  }

  async updateAlert(userId: string, id: string, input: UpdateAlertInput): Promise<AlertRecord> {
    const existing = await this.repository.findById(userId, id);
    if (!existing) {
      throw new AlertNotFoundError(id);
    }
    return this.repository.update(id, input);
  }

  async deleteAlert(userId: string, id: string): Promise<void> {
    const existing = await this.repository.findById(userId, id);
    if (!existing) {
      throw new AlertNotFoundError(id);
    }
    return this.repository.delete(userId, id);
  }
}
