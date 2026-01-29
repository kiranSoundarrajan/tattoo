import Gallery from '../models/Gallery';
import { IGalleryItem } from '../types';

class GalleryService {
  async createGalleryItem(galleryData: Omit<IGalleryItem, 'id'>) {
    // Extract only the fields that match the model
    const { title, description, imageUrl, type, category } = galleryData;
    return await Gallery.create({ title, description, imageUrl, type, category });
  }

  async getAllGalleryItems() {
    return await Gallery.findAll({
      order: [['createdAt', 'DESC']],
    });
  }

  async getGalleryItemsByCategory(category: string) {
    return await Gallery.findAll({
      where: { category },
      order: [['createdAt', 'DESC']],
    });
  }

  async getGalleryItemById(id: number) {
    return await Gallery.findByPk(id);
  }

  async updateGalleryItem(id: number, galleryData: Partial<IGalleryItem>) {
    const galleryItem = await Gallery.findByPk(id);
    
    if (!galleryItem) {
      throw new Error('Gallery item not found');
    }

    return await galleryItem.update(galleryData);
  }

  async deleteGalleryItem(id: number) {
    const galleryItem = await Gallery.findByPk(id);
    
    if (!galleryItem) {
      throw new Error('Gallery item not found');
    }

    await galleryItem.destroy();
    return true;
  }
}

export default new GalleryService();