import type { AuthNotification, PasswordResetPayload } from "./notification.js";

export class BrevoNotification implements AuthNotification {
  constructor(
    private readonly apiKey: string,
    private readonly senderEmail: string,
    private readonly senderName: string
  ) {}

  async sendPasswordReset(payload: PasswordResetPayload): Promise<void> {
    const resetUrl = `https://graphone.co/reset-password?token=${encodeURIComponent(payload.resetToken)}`;

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #333;">GraphOne</h1>
        <p style="color: #555; font-size: 16px;">
          We received a request to reset your password. Click the button below to set a new password.
        </p>
        <a href="${resetUrl}" style="display: inline-block; background-color: #FF5A5F; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 6px; font-size: 16px; font-weight: bold; margin: 20px 0;">
          Reset Password
        </a>
        <p style="color: #555; font-size: 14px;">
          This link expires in 15 minutes.
        </p>
        <p style="color: #555; font-size: 14px;">
          If the button doesn't work, copy and paste this link into your browser:
        </p>
        <p style="color: #555; font-size: 14px; word-break: break-all;">
          ${resetUrl}
        </p>
        <p style="color: #999; font-size: 12px;">
          If you did not request a password reset, please ignore this email.
        </p>
      </div>
    `;

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": this.apiKey,
      },
      body: JSON.stringify({
        sender: {
          email: this.senderEmail,
          name: this.senderName,
        },
        to: [{ email: payload.email }],
        subject: "Reset your GraphOne password",
        htmlContent: htmlBody,
      }),
    });

    if (!response.ok) {
      const body = await response.text();
      throw new Error(
        `Brevo API error: status ${response.status} — ${body}`
      );
    }
  }
}
