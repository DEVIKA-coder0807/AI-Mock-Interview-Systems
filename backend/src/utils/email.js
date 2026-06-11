import nodemailer from 'nodemailer';
import { ApiError } from './apiResponse.js';

const requiredEmailEnv = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS'];

const ensureEmailConfig = () => {
  const missingKeys = requiredEmailEnv.filter((key) => !process.env[key]);

  if (missingKeys.length) {
    throw new ApiError(500, `Email service is not configured. Missing: ${missingKeys.join(', ')}`);
  }
};

const createTransporter = () => {
  ensureEmailConfig();

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
};

export const sendEmail = async ({ to, subject, html, text }) => {
  const transporter = createTransporter();
  const fromName = process.env.SMTP_FROM || 'AI Mock Interview Platform';

  await transporter.sendMail({
    from: `"${fromName}" <${process.env.SMTP_USER}>`,
    to,
    subject,
    text,
    html
  });
};

export const sendOtpEmail = async ({ to, name, otp }) => {
  await sendEmail({
    to,
    subject: 'Verify your AI Mock Interview account',
    text: `Hi ${name}, your verification OTP is ${otp}. It expires in 5 minutes.`,
    html: `
      <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.6;">
        <h2>Verify your email</h2>
        <p>Hi ${name},</p>
        <p>Use this OTP to verify your AI Mock Interview Platform account:</p>
        <p style="font-size: 28px; font-weight: 700; letter-spacing: 6px;">${otp}</p>
        <p>This OTP expires in 5 minutes.</p>
        <p>If you did not create this account, you can safely ignore this email.</p>
      </div>
    `
  });
};
