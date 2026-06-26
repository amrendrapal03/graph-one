import type { AuthNotification, PasswordResetPayload } from "./notification.js";

export class BrevoNotification implements AuthNotification {
  constructor(
    private readonly apiKey: string,
    private readonly senderEmail: string,
    private readonly senderName: string
  ) {}

  async sendPasswordReset(payload: PasswordResetPayload): Promise<void> {
    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #333;">GraphOne</h1>
        <p style="color: #555; font-size: 16px;">
          We received a request to reset your password. Use the token below to proceed:
        </p>
        <div style="background-color: #f4f4f4; padding: 16px; border-radius: 6px; margin: 20px 0;">
          <code style="font-size: 18px; color: #333; font-weight: bold;">
            ${payload.resetToken}
          </code>
        </div>
        <p style="color: #555; font-size: 14px;">
          This token expires in 15 minutes.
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
