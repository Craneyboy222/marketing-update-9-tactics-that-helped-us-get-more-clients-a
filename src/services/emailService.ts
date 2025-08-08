import nodemailer from 'nodemailer';
import { logger } from '../utils/logger';

// Email service for sending emails
export class EmailService {
  private transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  async sendEmail(to: string, subject: string, text: string, html: string): Promise<void> {
    try {
      await this.transporter.sendMail({
        from: process.env.SMTP_USER,
        to,
        subject,
        text,
        html,
      });
    } catch (error) {
      logger.error(`Error sending email: ${error.message}`);
      throw error;
    }
  }
}