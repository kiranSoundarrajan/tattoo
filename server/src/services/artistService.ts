import Artist from '../models/Artist';
import { IArtist, IArtistCreate } from '../types';

class ArtistService {
  async createArtist(artistData: IArtistCreate) {
    return await Artist.create(artistData);
  }

  async getAllArtists() {
    return await Artist.findAll({
      order: [['createdAt', 'DESC']],
    });
  }

  async getArtistById(id: number) {
    return await Artist.findByPk(id);
  }

  async updateArtist(id: number, artistData: Partial<IArtistCreate>) {
    const artist = await Artist.findByPk(id);
    
    if (!artist) {
      throw new Error('Artist not found');
    }

    // If specialization is array, convert to string
    if (artistData.specialization && Array.isArray(artistData.specialization)) {
      artistData.specialization = JSON.stringify(artistData.specialization);
    }

    return await artist.update(artistData);
  }

  async deleteArtist(id: number) {
    const artist = await Artist.findByPk(id);
    
    if (!artist) {
      throw new Error('Artist not found');
    }

    await artist.destroy();
    return true;
  }
}

export default new ArtistService();