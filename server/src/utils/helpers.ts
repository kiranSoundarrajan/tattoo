import jwt, { SignOptions } from 'jsonwebtoken';
import { IJwtPayload } from '../types';

export const generateToken = (payload: IJwtPayload): string => {
  return jwt.sign(
    payload,
    process.env.JWT_SECRET as string,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' } as SignOptions
  );
};

export const validateEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const re = /^[\+]?[0-9]{10,15}$/;
  return re.test(phone);
};