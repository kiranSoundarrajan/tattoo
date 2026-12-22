import mongoose from 'mongoose';
import Artist from '../models/Artist';
import { serializeLeanDoc, serializeLeanList } from '../models/transform';
import { IArtistInput } from '../types';
import { AppError } from '../utils/apiResponse';
import { generateUniqueSlug } from '../utils/slug';

class ArtistService {
  async getAllArtists(options: { includeInactive?: boolean; featuredOnly?: boolean } = {}) {
    const filter: Record<string, unknown> = {};
    if (!options.includeInactive) filter.isActive = true;
    if (options.featuredOnly) filter.isFeatured = true;

    const artists = await Artist.find(filter)
      .sort({ isFeatured: -1, createdAt: -1 })
      .lean();

    return serializeLeanList(artists);
  }

  async getArtistById(idOrSlug: string) {
    const query = mongoose.isValidObjectId(idOrSlug)
      ? { _id: idOrSlug }
      : { slug: idOrSlug.toLowerCase() };

    const artist = await Artist.findOne(query).lean();
    if (!artist) {
      throw new AppError('Artist not found', 404);
    }
    return serializeLeanDoc(artist);
  }

  async createArtist(input: IArtistInput) {
    const slug = await generateUniqueSlug(Artist, input.slug || input.name, 'artist');
    const artist = await Artist.create({
      ...input,
      slug,
    });
    return artist.toJSON();
  }

  async updateArtist(id: string, input: Partial<IArtistInput>) {
    if (!mongoose.isValidObjectId(id)) {
      throw new AppError('Invalid artist id', 400);
    }

    const updateData: Record<string, unknown> = { ...input };
    if (input.name || input.slug) {
      updateData.slug = await generateUniqueSlug(
        Artist,
        input.slug || input.name!,
        'artist',
        id
      );
    }

    const artist = await Artist.findByIdAndUpdate(id, updateData, {
      returnDocument: 'after',
      runValidators: true,
    }).lean();

    if (!artist) {
      throw new AppError('Artist not found', 404);
    }
    return serializeLeanDoc(artist);
  }

  async deleteArtist(id: string) {
    if (!mongoose.isValidObjectId(id)) {
      throw new AppError('Invalid artist id', 400);
    }

    const artist = await Artist.findByIdAndDelete(id).lean();
    if (!artist) {
      throw new AppError('Artist not found', 404);
    }
    return true;
  }
}

export default new ArtistService();
