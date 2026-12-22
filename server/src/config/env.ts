import dotenv from 'dotenv';

dotenv.config();

const isProduction = process.env.NODE_ENV === 'production';

const jwtSecret = process.env.JWT_SECRET?.trim();
if (isProduction && !jwtSecret) {
  throw new Error('JWT_SECRET environment variable is required in production.');
}

export const env = {
  PORT: Number(process.env.PORT) || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  MONGODB_URI:
    process.env.MONGODB_URI?.trim() || 'mongodb://127.0.0.1:27017/tattoo_shop',
  JWT_SECRET: jwtSecret || 'dev_only_jwt_secret_change_me',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN?.trim() || '7d',
  ADMIN_REGISTER_SECRET: process.env.ADMIN_REGISTER_SECRET?.trim() || '',
  CLIENT_URL: process.env.CLIENT_URL?.trim() || 'http://localhost:3000',
  SUPER_ADMIN_EMAIL: process.env.SUPER_ADMIN_EMAIL?.trim().toLowerCase() || '',
  SUPER_ADMIN_PASSWORD: process.env.SUPER_ADMIN_PASSWORD || '',
  SUPER_ADMIN_NAME: process.env.SUPER_ADMIN_NAME?.trim() || 'Super Admin',
  SMTP_HOST: process.env.SMTP_HOST?.trim() || '',
  SMTP_PORT: Number(process.env.SMTP_PORT) || 587,
  SMTP_SECURE: process.env.SMTP_SECURE === 'true',
  SMTP_USER: process.env.SMTP_USER?.trim() || '',
  SMTP_PASS: process.env.SMTP_PASS || '',
  EMAIL_FROM:
    process.env.EMAIL_FROM?.trim() || 'Ink Masters Studio <no-reply@inkmasters.com>',
};
