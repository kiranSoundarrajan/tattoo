import mongoose from 'mongoose';
import Artist from '../models/Artist';
import Gallery from '../models/Gallery';
import { serializeLeanDoc, serializeLeanList } from '../models/transform';
import { IGalleryInput } from '../types';
import { AppError } from '../utils/apiResponse';
import { escapeRegex } from '../utils/helpers';

class GalleryService {
  /**
   * Enriches gallery items with artistName in O(N + M) using a HashMap
   * instead of O(N * M) nested scans or N+1 queries.
   */
  private async attachArtistNames(items: any[]) {
    const artistIds = new Set<string>();
    for (const item of items) {
      if (item.artistId) {
        artistIds.add(String(item.artistId));
      }
    }

    if (artistIds.size === 0) return items;

    const artists = await Artist.find({ _id: { $in: Array.from(artistIds) } })
      .select('name')
      .lean();

    const artistNameMap = new Map<string, string>();
    for (const artist of artists) {
      artistNameMap.set(String(artist._id), artist.name);
    }

    return items.map((item) => ({
      ...item,
      artistId: item.artistId ? String(item.artistId) : undefined,
      artistName: item.artistId
        ? artistNameMap.get(String(item.artistId))
        : undefined,
    }));
  }

  async getGalleryItems(filters: { category?: string; search?: string; artistId?: string } = {}) {
    const query: Record<string, unknown> = {};

    if (filters.category && filters.category !== 'all') {
      query.category = filters.category.toLowerCase().trim();
    }

    if (filters.artistId && mongoose.isValidObjectId(filters.artistId)) {
      query.artistId = filters.artistId;
    }

    if (filters.search?.trim()) {
      const rx = new RegExp(escapeRegex(filters.search.trim()), 'i');
      query.$or = [{ title: rx }, { description: rx }, { tags: rx }];
    }

    const items = await Gallery.find(query).sort({ createdAt: -1 }).lean();
    return this.attachArtistNames(serializeLeanList(items));
  }

  async getGalleryItemById(id: string, incrementViews = false) {
    if (!mongoose.isValidObjectId(id)) {
      throw new AppError('Invalid gallery id', 400);
    }

    const item = incrementViews
      ? await Gallery.findByIdAndUpdate(
          id,
          { $inc: { views: 1 } },
          { returnDocument: 'after' }
        ).lean()
      : await Gallery.findById(id).lean();

    if (!item) {
      throw new AppError('Gallery item not found', 404);
    }

    const [enriched] = await this.attachArtistNames([serializeLeanDoc(item)!]);
    return enriched;
  }

  async toggleLike(id: string, increment = true) {
    if (!mongoose.isValidObjectId(id)) {
      throw new AppError('Invalid gallery id', 400);
    }

    const delta = increment ? 1 : -1;
    const item = await Gallery.findByIdAndUpdate(
      id,
      [{ $set: { likes: { $max: [0, { $add: ['$likes', delta] }] } } }],
      { returnDocument: 'after', updatePipeline: true }
    ).lean();

    if (!item) {
      throw new AppError('Gallery item not found', 404);
    }
    return { id: String(item._id), likes: item.likes };
  }

  async createGalleryItem(input: IGalleryInput) {
    const artistId =
      input.artistId && mongoose.isValidObjectId(input.artistId)
        ? input.artistId
        : null;

    const item = await Gallery.create({
      ...input,
      category: input.category.toLowerCase().trim(),
      artistId,
    });

    const [enriched] = await this.attachArtistNames([item.toJSON()]);
    return enriched;
  }

  async updateGalleryItem(id: string, input: Partial<IGalleryInput>) {
    if (!mongoose.isValidObjectId(id)) {
      throw new AppError('Invalid gallery id', 400);
    }

    const updateData: Record<string, unknown> = { ...input };
    if (input.category) {
      updateData.category = input.category.toLowerCase().trim();
    }
    if (input.artistId !== undefined) {
      updateData.artistId =
        input.artistId && mongoose.isValidObjectId(input.artistId)
          ? input.artistId
          : null;
    }

    const item = await Gallery.findByIdAndUpdate(id, updateData, {
      returnDocument: 'after',
      runValidators: true,
    }).lean();

    if (!item) {
      throw new AppError('Gallery item not found', 404);
    }

    const [enriched] = await this.attachArtistNames([serializeLeanDoc(item)!]);
    return enriched;
  }

  async deleteGalleryItem(id: string) {
    if (!mongoose.isValidObjectId(id)) {
      throw new AppError('Invalid gallery id', 400);
    }

    const deleted = await Gallery.findByIdAndDelete(id).lean();
    if (!deleted) {
      throw new AppError('Gallery item not found', 404);
    }
    return true;
  }
}

export default new GalleryService();
