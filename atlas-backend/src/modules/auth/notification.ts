export interface PasswordResetPayload {
  email: string;
  resetToken: string;
}

export interface AuthNotification {
  sendPasswordReset(payload: PasswordResetPayload): Promise<void>;
}

export class NoopNotification implements AuthNotification {
  async sendPasswordReset(_payload: PasswordResetPayload): Promise<void> {}
}
