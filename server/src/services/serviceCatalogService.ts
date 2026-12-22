import mongoose from 'mongoose';
import { DEFAULT_SERVICES } from '../constants/defaultContent';
import Service from '../models/Service';
import { serializeLeanDoc, serializeLeanList } from '../models/transform';
import { IServiceInput } from '../types';
import { AppError } from '../utils/apiResponse';
import { generateUniqueSlug } from '../utils/slug';

class ServiceCatalogService {
  async ensureSeededIfEmpty() {
    const count = await Service.estimatedDocumentCount();
    if (count === 0) {
      await Service.insertMany(DEFAULT_SERVICES);
    }
  }

  async getServices(includeInactive = false) {
    await this.ensureSeededIfEmpty();
    const filter = includeInactive ? {} : { isActive: true };
    const services = await Service.find(filter)
      .sort({ order: 1, createdAt: 1 })
      .lean();
    return serializeLeanList(services);
  }

  async createService(input: IServiceInput) {
    const slug = await generateUniqueSlug(Service, input.slug || input.title, 'service');
    const service = await Service.create({ ...input, slug });
    return service.toJSON();
  }

  async updateService(id: string, input: Partial<IServiceInput>) {
    if (!mongoose.isValidObjectId(id)) {
      throw new AppError('Invalid service id', 400);
    }

    const updateData: Record<string, unknown> = { ...input };
    if (input.title || input.slug) {
      updateData.slug = await generateUniqueSlug(
        Service,
        input.slug || input.title!,
        'service',
        id
      );
    }

    const service = await Service.findByIdAndUpdate(id, updateData, {
      returnDocument: 'after',
      runValidators: true,
    }).lean();

    if (!service) {
      throw new AppError('Service not found', 404);
    }
    return serializeLeanDoc(service);
  }

  async deleteService(id: string) {
    if (!mongoose.isValidObjectId(id)) {
      throw new AppError('Invalid service id', 400);
    }

    const deleted = await Service.findByIdAndDelete(id).lean();
    if (!deleted) {
      throw new AppError('Service not found', 404);
    }
    return true;
  }
}

export default new ServiceCatalogService();
