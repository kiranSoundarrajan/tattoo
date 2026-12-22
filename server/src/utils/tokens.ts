import crypto from 'crypto';

export const createHashedToken = () => {
  const rawToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashToken(rawToken);
  return { rawToken, tokenHash };
};

export const createHashedOtp = () => {
  const otp = crypto.randomInt(100000, 1000000).toString();
  const otpHash = hashToken(otp);
  return { otp, otpHash };
};

export const hashToken = (raw: string): string => {
  return crypto.createHash('sha256').update(raw.trim()).digest('hex');
};

export const safeHashEqual = (aHex: string, bHex: string): boolean => {
  const a = Buffer.from(aHex, 'utf8');
  const b = Buffer.from(bHex, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
};
