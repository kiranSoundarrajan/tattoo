import { Request, Response } from 'express';
import galleryService from '../services/galleryService';

class GalleryController {

  async createGalleryItem(req: Request, res: Response) {
    try {
      const title = this.getStringValue(req.body.title);
      const description = this.getStringValue(req.body.description);
      const type = this.getStringValue(req.body.type);
      const category = this.getStringValue(req.body.category);

      const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';

      if (!title || !type || !category || !imageUrl) {
        return res.status(400).json({
          success: false,
          message: 'Please provide all required fields',
        });
      }

      const galleryItem = await galleryService.createGalleryItem({
        title,
        description,
        imageUrl,
        type: type as 'image' | 'video',
        category,
      });

      res.status(201).json({
        success: true,
        data: galleryItem,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getAllGalleryItems(req: Request, res: Response) {
    try {
      const { category } = req.query;

      let galleryItems;

      // ✅ FIX: string | string[] handled
      if (category && typeof category === 'string') {
        galleryItems = await galleryService.getGalleryItemsByCategory(category);
      } else {
        galleryItems = await galleryService.getAllGalleryItems();
      }

      res.status(200).json({
        success: true,
        data: galleryItems,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteGalleryItem(req: Request, res: Response) {
    try {
      const { id } = req.params;

      // ✅ MAIN FIX HERE
      if (!id || Array.isArray(id)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid gallery id',
        });
      }

      await galleryService.deleteGalleryItem(Number(id));

      res.status(200).json({
        success: true,
        message: 'Gallery item deleted successfully',
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ================= HELPER =================
  private getStringValue(value: any): string {
    if (typeof value === 'string') return value;
    if (value === null || value === undefined) return '';
    return String(value);
  }
}

export default new GalleryController();
