import { Request, Response } from 'express';
import artistService from '../services/artistService';

class ArtistController {

  async createArtist(req: Request, res: Response) {
    try {
      const name = this.getStringValue(req.body.name);
      const bio = this.getStringValue(req.body.bio);
      const experience = this.getStringValue(req.body.experience);
      const instagram = req.body.instagram
        ? this.getStringValue(req.body.instagram)
        : undefined;

      const specialization = req.body.specialization;
      const photoUrl = req.file ? `/uploads/${req.file.filename}` : '';

      if (!name || !bio || !photoUrl || !specialization || !experience) {
        return res.status(400).json({
          success: false,
          message: 'Please provide all required fields',
        });
      }

      const specializationArray = this.processSpecialization(specialization);

      const artistData = {
        name,
        bio,
        photoUrl,
        specialization: JSON.stringify(specializationArray),
        experience: Number(experience) || 0,
        instagram,
      };

      const artist = await artistService.createArtist(artistData);

      res.status(201).json({
        success: true,
        data: {
          ...artist.toJSON(),
          specialization: specializationArray,
        },
      });
    } catch (error: any) {
      console.error('Create artist error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Server error',
      });
    }
  }

  async getAllArtists(req: Request, res: Response) {
    try {
      const artists = await artistService.getAllArtists();

      const formattedArtists = artists.map(artist => {
        const data = artist.toJSON() as any;
        return {
          ...data,
          specialization: data.specialization
            ? JSON.parse(data.specialization)
            : [],
        };
      });

      res.status(200).json({
        success: true,
        data: formattedArtists,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteArtist(req: Request, res: Response) {
    try {
      const { id } = req.params;

      // ✅ FIX: string | string[] handled
      if (!id || Array.isArray(id)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid artist id',
        });
      }

      await artistService.deleteArtist(Number(id));

      res.status(200).json({
        success: true,
        message: 'Artist deleted successfully',
      });
    } catch (error: any) {
      console.error('Delete artist error:', error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ================= HELPERS =================

  private getStringValue(value: any): string {
    if (typeof value === 'string') return value;
    if (value === null || value === undefined) return '';
    return String(value);
  }

  private processSpecialization(value: any): string[] {
    if (Array.isArray(value)) {
      return value.map(v => this.getStringValue(v));
    }

    const str = this.getStringValue(value);

    try {
      const parsed = JSON.parse(str);
      if (Array.isArray(parsed)) {
        return parsed.map(v => this.getStringValue(v));
      }
      return [this.getStringValue(parsed)];
    } catch {
      return str
        .split(',')
        .map(v => v.trim())
        .filter(Boolean);
    }
  }
}

export default new ArtistController();
