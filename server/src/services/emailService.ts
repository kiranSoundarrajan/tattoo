import nodemailer, { Transporter } from 'nodemailer';
import { env } from '../config/env';

interface SendEmailInput {
  to: string;
  subject: string;
  html: string;
  text: string;
}

class EmailService {
  private transporter: Transporter | null = null;

  private isSmtpConfigured(): boolean {
    return Boolean(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS);
  }

  private getTransporter(): Transporter {
    if (!this.transporter) {
      this.transporter = nodemailer.createTransport({
        host: env.SMTP_HOST,
        port: env.SMTP_PORT,
        secure: env.SMTP_SECURE,
        auth: {
          user: env.SMTP_USER,
          pass: env.SMTP_PASS,
        },
      });
    }
    return this.transporter;
  }

  async sendEmail(input: SendEmailInput): Promise<{ delivered: boolean; previewMode: boolean }> {
    if (!this.isSmtpConfigured()) {
      console.log('\n========================================');
      console.log(`[DEV EMAIL PREVIEW] To: ${input.to}`);
      console.log(`Subject: ${input.subject}`);
      console.log(input.text);
      console.log('========================================\n');
      return { delivered: false, previewMode: true };
    }

    await this.getTransporter().sendMail({
      from: env.EMAIL_FROM,
      to: input.to,
      subject: input.subject,
      text: input.text,
      html: input.html,
    });

    return { delivered: true, previewMode: false };
  }

  async sendVerificationOtpEmail(to: string, name: string, otp: string) {
    const subject = 'Your verification OTP — Ink Masters Tattoo Studio';
    const text = `Hi ${name},\n\nYour 6-digit email verification OTP is:\n\n    ${otp}\n\nThis code expires in 10 minutes. Do not share it with anyone.`;
    const html = `
      <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px;">
        <h2 style="color:#111827;margin-bottom:12px;">Verify your email address</h2>
        <p style="color:#374151;line-height:1.5;">Hi ${name},</p>
        <p style="color:#374151;line-height:1.5;">Use the 6-digit OTP below to verify your email for <strong>Ink Masters Tattoo Studio</strong>:</p>
        <div style="margin:24px 0;padding:18px;background:#f3f4f6;border-radius:10px;text-align:center;">
          <span style="font-size:32px;font-weight:bold;letter-spacing:8px;color:#dc2626;">${otp}</span>
        </div>
        <p style="color:#6b7280;font-size:13px;">This OTP expires in <strong>10 minutes</strong>. Do not share it with anyone.</p>
      </div>
    `;
    return this.sendEmail({ to, subject, text, html });
  }

  async sendPasswordResetEmail(to: string, name: string, resetUrl: string) {
    const subject = 'Reset your password — Ink Masters Tattoo Studio';
    const text = `Hi ${name},\n\nWe received a request to reset your password. Open this link to set a new password:\n${resetUrl}\n\nThis link expires in 1 hour. If you did not request a reset, you can safely ignore this email.`;
    const html = `
      <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px;">
        <h2 style="color:#111827;margin-bottom:12px;">Reset your password</h2>
        <p style="color:#374151;line-height:1.5;">Hi ${name},</p>
        <p style="color:#374151;line-height:1.5;">Click the button below to choose a new password for your account:</p>
        <p style="margin:24px 0;">
          <a href="${resetUrl}" style="display:inline-block;background:#dc2626;color:#ffffff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold;">Reset Password</a>
        </p>
        <p style="color:#6b7280;font-size:13px;">Or copy this link into your browser:<br/>${resetUrl}</p>
        <p style="color:#9ca3af;font-size:12px;margin-top:24px;">This link expires in 1 hour. If you didn't request this, ignore this email.</p>
      </div>
    `;
    return this.sendEmail({ to, subject, text, html });
  }
}

export default new EmailService();
