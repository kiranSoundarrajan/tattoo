import mongoose from 'mongoose';
import Artist from '../models/Artist';
import { IArtistCreate } from '../types';

class ArtistService {
  async createArtist(artistData: IArtistCreate) {
    return await Artist.create(artistData);
  }

  async getAllArtists() {
    return await Artist.find().sort({ createdAt: -1 });
  }

  async getArtistById(id: string) {
    if (!mongoose.isValidObjectId(id)) {
      return null;
    }
    return await Artist.findById(id);
  }

  async updateArtist(id: string, artistData: Partial<IArtistCreate>) {
    if (!mongoose.isValidObjectId(id)) {
      throw new Error('Invalid artist id');
    }

    const artist = await Artist.findByIdAndUpdate(id, artistData, {
      new: true,
      runValidators: true,
    });

    if (!artist) {
      throw new Error('Artist not found');
    }

    return artist;
  }

  async deleteArtist(id: string) {
    if (!mongoose.isValidObjectId(id)) {
      throw new Error('Invalid artist id');
    }

    const artist = await Artist.findByIdAndDelete(id);

    if (!artist) {
      throw new Error('Artist not found');
    }

    return true;
  }
}

export default new ArtistService();
