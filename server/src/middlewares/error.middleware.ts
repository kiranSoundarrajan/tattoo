import { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import multer from 'multer';
import { AppError, sendError } from '../utils/apiResponse';

export const notFoundHandler = (req: Request, res: Response) => {
  return sendError(res, `Route not found: ${req.method} ${req.originalUrl}`, 404);
};

export const errorHandler = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (err instanceof AppError) {
    return sendError(res, err.message, err.statusCode, err.details);
  }

  if (err instanceof multer.MulterError) {
    return sendError(res, `Upload error: ${err.message}`, 400);
  }

  if (err instanceof mongoose.Error.ValidationError) {
    const errors = Object.values(err.errors).map((e) => e.message);
    return sendError(res, errors[0] || 'Validation failed', 400, errors);
  }

  if (err instanceof mongoose.Error.CastError) {
    return sendError(res, `Invalid ${err.path}: ${err.value}`, 400);
  }

  if (err && err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || 'field';
    return sendError(res, `A record with that ${field} already exists`, 409);
  }

  if (err?.message === 'Only images and videos are allowed') {
    return sendError(res, err.message, 400);
  }

  console.error('Unhandled server error:', err);
  return sendError(res, err?.message || 'Internal server error', 500);
};
