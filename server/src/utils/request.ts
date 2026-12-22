import { Request } from 'express';
import { AppError } from './apiResponse';
import { isSafeUrlOrPath, toStringValue } from './helpers';

export const requireParamId = (
  id: string | string[] | undefined,
  label: string
): string => {
  if (!id || Array.isArray(id)) {
    throw new AppError(`Invalid ${label} id`, 400);
  }
  return id;
};

export const resolveUploadedMediaUrl = (
  req: Request,
  fallbackFields: string[] = ['imageUrl']
): string => {
  if (req.file) {
    return `/uploads/${req.file.filename}`;
  }
  for (const field of fallbackFields) {
    const provided = toStringValue(req.body?.[field]);
    if (provided && isSafeUrlOrPath(provided)) {
      return provided;
    }
  }
  return '';
};
