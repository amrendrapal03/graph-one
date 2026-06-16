export class UserNotFoundError extends Error {
  constructor(userId: string) {
    super(`User not found: ${userId}`);
    this.name = "UserNotFoundError";
  }
}

export class InvalidUserUpdateError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidUserUpdateError";
  }
}
