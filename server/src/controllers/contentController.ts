import { Request, Response, NextFunction } from 'express';
import {
  CONTENT_KEY_PERMISSION_MAP,
  PageContentKey,
  USER_ROLES,
} from '../constants/permissions';
import { AuthRequest } from '../middlewares/auth.middleware';
import siteContentService from '../services/siteContentService';
import { AppError, sendSuccess } from '../utils/apiResponse';

class ContentController {
  async getAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const content = await siteContentService.getAllContent();
      return sendSuccess(res, content);
    } catch (error) {
      next(error);
    }
  }

  async getByKey(req: Request, res: Response, next: NextFunction) {
    try {
      const { key } = req.params;
      if (!key || Array.isArray(key) || !siteContentService.isValidKey(key)) {
        throw new AppError('Invalid content page key', 400);
      }
      const content = await siteContentService.getContentByKey(key);
      return sendSuccess(res, content);
    } catch (error) {
      next(error);
    }
  }

  async upsertByKey(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { key } = req.params;
      if (!key || Array.isArray(key) || !siteContentService.isValidKey(key)) {
        throw new AppError('Invalid content page key', 400);
      }

      const typedKey = key as PageContentKey;
      const requiredPermission = CONTENT_KEY_PERMISSION_MAP[typedKey];

      if (
        req.user!.role !== USER_ROLES.SUPER_ADMIN &&
        !req.user!.permissionSet.has(requiredPermission)
      ) {
        throw new AppError(
          `Access denied. Missing "${requiredPermission}" permission.`,
          403
        );
      }

      const payload =
        req.body?.data && typeof req.body.data === 'object'
          ? req.body.data
          : req.body;

      const updated = await siteContentService.upsertContent(
        typedKey,
        payload,
        req.user?.id
      );
      return sendSuccess(res, updated, 200, 'Page content saved successfully');
    } catch (error) {
      next(error);
    }
  }
}

export default new ContentController();
