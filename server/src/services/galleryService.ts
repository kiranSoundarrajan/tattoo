import mongoose from 'mongoose';
import Gallery from '../models/Gallery';
import { IGalleryItem } from '../types';

class GalleryService {
  async createGalleryItem(galleryData: Omit<IGalleryItem, 'id'>) {
    const { title, description, imageUrl, type, category } = galleryData;
    return await Gallery.create({ title, description, imageUrl, type, category });
  }

  async getAllGalleryItems() {
    return await Gallery.find().sort({ createdAt: -1 });
  }

  async getGalleryItemsByCategory(category: string) {
    return await Gallery.find({ category }).sort({ createdAt: -1 });
  }

  async getGalleryItemById(id: string) {
    if (!mongoose.isValidObjectId(id)) {
      return null;
    }
    return await Gallery.findById(id);
  }

  async updateGalleryItem(id: string, galleryData: Partial<IGalleryItem>) {
    if (!mongoose.isValidObjectId(id)) {
      throw new Error('Invalid gallery id');
    }

    const galleryItem = await Gallery.findByIdAndUpdate(id, galleryData, {
      new: true,
      runValidators: true,
    });

    if (!galleryItem) {
      throw new Error('Gallery item not found');
    }

    return galleryItem;
  }

  async deleteGalleryItem(id: string) {
    if (!mongoose.isValidObjectId(id)) {
      throw new Error('Invalid gallery id');
    }

    const galleryItem = await Gallery.findByIdAndDelete(id);

    if (!galleryItem) {
      throw new Error('Gallery item not found');
    }

    return true;
  }
}

export default new GalleryService();
