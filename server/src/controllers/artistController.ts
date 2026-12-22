import { Request, Response, NextFunction } from 'express';
import artistService from '../services/artistService';
import { AppError, sendSuccess } from '../utils/apiResponse';
import { requireParamId, resolveUploadedMediaUrl } from '../utils/request';
import { toBoolean, toStringArray, toStringValue } from '../utils/helpers';

class ArtistController {
  async getAllArtists(req: Request, res: Response, next: NextFunction) {
    try {
      const includeInactive = toBoolean(req.query.includeInactive, false);
      const artists = await artistService.getAllArtists({ includeInactive });
      return sendSuccess(res, artists);
    } catch (error) {
      next(error);
    }
  }

  async getFeaturedArtists(_req: Request, res: Response, next: NextFunction) {
    try {
      const artists = await artistService.getAllArtists({ featuredOnly: true });
      return sendSuccess(res, artists);
    } catch (error) {
      next(error);
    }
  }

  async getArtistById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = requireParamId(req.params.id, 'artist');
      const artist = await artistService.getArtistById(id);
      return sendSuccess(res, artist);
    } catch (error) {
      next(error);
    }
  }

  async createArtist(req: Request, res: Response, next: NextFunction) {
    try {
      const name = toStringValue(req.body.name);
      const bio = toStringValue(req.body.bio);
      const imageUrl = resolveUploadedMediaUrl(req, ['imageUrl', 'photoUrl']);
      const specialization = toStringArray(req.body.specialization);
      const experience = Number(req.body.experience);

      if (!name || !bio || !imageUrl || Number.isNaN(experience)) {
        throw new AppError('Name, bio, image, and experience are required', 400);
      }

      const artist = await artistService.createArtist({
        name,
        title: toStringValue(req.body.title) || 'Tattoo Artist',
        bio,
        imageUrl,
        specialization,
        experience,
        hourlyRate: req.body.hourlyRate !== undefined ? Number(req.body.hourlyRate) : 200,
        rating: req.body.rating !== undefined ? Number(req.body.rating) : 5,
        instagram: toStringValue(req.body.instagram) || undefined,
        facebook: toStringValue(req.body.facebook) || undefined,
        twitter: toStringValue(req.body.twitter) || undefined,
        isFeatured: toBoolean(req.body.isFeatured, false),
        isActive: toBoolean(req.body.isActive, true),
      });

      return sendSuccess(res, artist, 201, 'Artist created successfully');
    } catch (error) {
      next(error);
    }
  }

  async updateArtist(req: Request, res: Response, next: NextFunction) {
    try {
      const id = requireParamId(req.params.id, 'artist');

      const updateData: Record<string, unknown> = {};
      if (req.body.name !== undefined) updateData.name = toStringValue(req.body.name);
      if (req.body.title !== undefined) updateData.title = toStringValue(req.body.title);
      if (req.body.bio !== undefined) updateData.bio = toStringValue(req.body.bio);
      if (req.body.specialization !== undefined) {
        updateData.specialization = toStringArray(req.body.specialization);
      }
      if (req.body.experience !== undefined) {
        updateData.experience = Number(req.body.experience);
      }
      if (req.body.hourlyRate !== undefined) {
        updateData.hourlyRate = Number(req.body.hourlyRate);
      }
      if (req.body.rating !== undefined) {
        updateData.rating = Number(req.body.rating);
      }
      if (req.body.instagram !== undefined) {
        updateData.instagram = toStringValue(req.body.instagram);
      }
      if (req.body.facebook !== undefined) {
        updateData.facebook = toStringValue(req.body.facebook);
      }
      if (req.body.twitter !== undefined) {
        updateData.twitter = toStringValue(req.body.twitter);
      }
      if (req.body.isFeatured !== undefined) {
        updateData.isFeatured = toBoolean(req.body.isFeatured);
      }
      if (req.body.isActive !== undefined) {
        updateData.isActive = toBoolean(req.body.isActive);
      }

      const newImage = resolveUploadedMediaUrl(req, ['imageUrl', 'photoUrl']);
      if (newImage) updateData.imageUrl = newImage;

      const artist = await artistService.updateArtist(id, updateData);
      return sendSuccess(res, artist, 200, 'Artist updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async deleteArtist(req: Request, res: Response, next: NextFunction) {
    try {
      const id = requireParamId(req.params.id, 'artist');
      await artistService.deleteArtist(id);
      return sendSuccess(res, null, 200, 'Artist deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}

export default new ArtistController();
