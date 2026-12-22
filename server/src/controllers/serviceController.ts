import { Request, Response, NextFunction } from 'express';
import serviceCatalogService from '../services/serviceCatalogService';
import { AppError, sendSuccess } from '../utils/apiResponse';
import { requireParamId } from '../utils/request';
import { toBoolean, toStringArray, toStringValue } from '../utils/helpers';

class ServiceController {
  async getServices(req: Request, res: Response, next: NextFunction) {
    try {
      const includeInactive = toBoolean(req.query.includeInactive, false);
      const services = await serviceCatalogService.getServices(includeInactive);
      return sendSuccess(res, services);
    } catch (error) {
      next(error);
    }
  }

  async createService(req: Request, res: Response, next: NextFunction) {
    try {
      const title = toStringValue(req.body.title);
      const description = toStringValue(req.body.description);
      const priceLabel = toStringValue(req.body.priceLabel);
      const duration = toStringValue(req.body.duration);

      if (!title || !description || !priceLabel || !duration) {
        throw new AppError(
          'Title, description, price label, and duration are required',
          400
        );
      }

      const service = await serviceCatalogService.createService({
        title,
        description,
        priceLabel,
        basePrice: Number(req.body.basePrice) || 0,
        duration,
        features: toStringArray(req.body.features),
        popular: toBoolean(req.body.popular, false),
        isActive: toBoolean(req.body.isActive, true),
        order: Number(req.body.order) || 0,
        icon: toStringValue(req.body.icon) || 'Palette',
      });

      return sendSuccess(res, service, 201, 'Service created successfully');
    } catch (error) {
      next(error);
    }
  }

  async updateService(req: Request, res: Response, next: NextFunction) {
    try {
      const id = requireParamId(req.params.id, 'service');

      const updateData: Record<string, unknown> = {};
      if (req.body.title !== undefined) updateData.title = toStringValue(req.body.title);
      if (req.body.description !== undefined) {
        updateData.description = toStringValue(req.body.description);
      }
      if (req.body.priceLabel !== undefined) {
        updateData.priceLabel = toStringValue(req.body.priceLabel);
      }
      if (req.body.basePrice !== undefined) {
        updateData.basePrice = Number(req.body.basePrice) || 0;
      }
      if (req.body.duration !== undefined) {
        updateData.duration = toStringValue(req.body.duration);
      }
      if (req.body.features !== undefined) {
        updateData.features = toStringArray(req.body.features);
      }
      if (req.body.popular !== undefined) {
        updateData.popular = toBoolean(req.body.popular);
      }
      if (req.body.isActive !== undefined) {
        updateData.isActive = toBoolean(req.body.isActive);
      }
      if (req.body.order !== undefined) updateData.order = Number(req.body.order) || 0;
      if (req.body.icon !== undefined) updateData.icon = toStringValue(req.body.icon);

      const service = await serviceCatalogService.updateService(id, updateData);
      return sendSuccess(res, service, 200, 'Service updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async deleteService(req: Request, res: Response, next: NextFunction) {
    try {
      const id = requireParamId(req.params.id, 'service');
      await serviceCatalogService.deleteService(id);
      return sendSuccess(res, null, 200, 'Service deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}

export default new ServiceController();
