export { ModuleError } from "../admin-review/errors.js";

import { ModuleError } from "../admin-review/errors.js";

export class AlertNotFoundError extends ModuleError {
  constructor(alertId: string) {
    super(404, "ALERT_NOT_FOUND", `Alert not found: ${alertId}`);
    this.name = "AlertNotFoundError";
  }
}

export class AlertAccessDeniedError extends ModuleError {
  constructor() {
    super(403, "ALERT_ACCESS_DENIED", "You do not have access to this alert.");
    this.name = "AlertAccessDeniedError";
  }
}

export class InvalidAlertConditionError extends ModuleError {
  constructor(message = "The alert condition is invalid.") {
    super(422, "INVALID_ALERT_CONDITION", message);
    this.name = "InvalidAlertConditionError";
  }
}

export class AlertValidationError extends ModuleError {
  constructor(fieldErrors: Record<string, string[] | undefined>) {
    super(422, "VALIDATION_ERROR", "Validation failed.", fieldErrors);
    this.name = "AlertValidationError";
  }
}
