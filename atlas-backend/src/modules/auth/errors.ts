export { ModuleError } from "../admin-review/errors.js";

import { ModuleError } from "../admin-review/errors.js";

export class UserAlreadyExistsError extends ModuleError {
  constructor(email: string) {
    super(409, "USER_ALREADY_EXISTS", `A user with this email already exists.`);
    this.name = "UserAlreadyExistsError";
  }
}

export class InvalidCredentialsError extends ModuleError {
  constructor() {
    super(401, "INVALID_CREDENTIALS", "Invalid email or password.");
    this.name = "InvalidCredentialsError";
  }
}

export class UnauthorizedError extends ModuleError {
  constructor(message = "Authentication required.") {
    super(401, "UNAUTHORIZED", message);
    this.name = "UnauthorizedError";
  }
}

export class InvalidResetTokenError extends ModuleError {
  constructor() {
    super(400, "INVALID_RESET_TOKEN", "The reset token is invalid or has expired.");
    this.name = "InvalidResetTokenError";
  }
}
