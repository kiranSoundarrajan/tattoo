import { Request, Response, NextFunction } from 'express';
import galleryService from '../services/galleryService';
import { AppError, sendSuccess } from '../utils/apiResponse';
import { requireParamId, resolveUploadedMediaUrl } from '../utils/request';
import { toBoolean, toStringArray, toStringValue } from '../utils/helpers';

class GalleryController {
  async getAllGalleryItems(req: Request, res: Response, next: NextFunction) {
    try {
      const category =
        typeof req.query.category === 'string' ? req.query.category : undefined;
      const search =
        typeof req.query.search === 'string' ? req.query.search : undefined;
      const artistId =
        typeof req.query.artistId === 'string' ? req.query.artistId : undefined;

      const items = await galleryService.getGalleryItems({
        category,
        search,
        artistId,
      });
      return sendSuccess(res, items);
    } catch (error) {
      next(error);
    }
  }

  async getByCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const category = requireParamId(req.params.category, 'category');
      const items = await galleryService.getGalleryItems({ category });
      return sendSuccess(res, items);
    } catch (error) {
      next(error);
    }
  }

  async getGalleryItemById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = requireParamId(req.params.id, 'gallery');
      const item = await galleryService.getGalleryItemById(id, true);
      return sendSuccess(res, item);
    } catch (error) {
      next(error);
    }
  }

  async likeGalleryItem(req: Request, res: Response, next: NextFunction) {
    try {
      const id = requireParamId(req.params.id, 'gallery');
      const increment = req.body?.liked !== false;
      const result = await galleryService.toggleLike(id, increment);
      return sendSuccess(res, result);
    } catch (error) {
      next(error);
    }
  }

  async createGalleryItem(req: Request, res: Response, next: NextFunction) {
    try {
      const title = toStringValue(req.body.title);
      const category = toStringValue(req.body.category);
      const imageUrl = resolveUploadedMediaUrl(req);
      const type = toStringValue(req.body.type) === 'video' ? 'video' : 'image';

      if (!title || !category || !imageUrl) {
        throw new AppError('Title, category, and media image/URL are required', 400);
      }

      const item = await galleryService.createGalleryItem({
        title,
        description: toStringValue(req.body.description),
        imageUrl,
        type,
        category,
        artistId: toStringValue(req.body.artistId) || null,
        tags: toStringArray(req.body.tags),
        isFeatured: toBoolean(req.body.isFeatured, false),
      });

      return sendSuccess(res, item, 201, 'Gallery item created successfully');
    } catch (error) {
      next(error);
    }
  }

  async updateGalleryItem(req: Request, res: Response, next: NextFunction) {
    try {
      const id = requireParamId(req.params.id, 'gallery');

      const updateData: Record<string, unknown> = {};
      if (req.body.title !== undefined) updateData.title = toStringValue(req.body.title);
      if (req.body.description !== undefined) {
        updateData.description = toStringValue(req.body.description);
      }
      if (req.body.category !== undefined) {
        updateData.category = toStringValue(req.body.category);
      }
      if (req.body.type !== undefined) {
        updateData.type = toStringValue(req.body.type) === 'video' ? 'video' : 'image';
      }
      if (req.body.artistId !== undefined) {
        updateData.artistId = toStringValue(req.body.artistId) || null;
      }
      if (req.body.tags !== undefined) {
        updateData.tags = toStringArray(req.body.tags);
      }
      if (req.body.isFeatured !== undefined) {
        updateData.isFeatured = toBoolean(req.body.isFeatured);
      }

      const mediaUrl = resolveUploadedMediaUrl(req);
      if (mediaUrl) updateData.imageUrl = mediaUrl;

      const item = await galleryService.updateGalleryItem(id, updateData);
      return sendSuccess(res, item, 200, 'Gallery item updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async deleteGalleryItem(req: Request, res: Response, next: NextFunction) {
    try {
      const id = requireParamId(req.params.id, 'gallery');
      await galleryService.deleteGalleryItem(id);
      return sendSuccess(res, null, 200, 'Gallery item deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}

export default new GalleryController();
