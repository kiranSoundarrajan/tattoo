import { Request } from 'express';

export interface CreateArtistRequest extends Request {
  body: {
    name: string;
    bio: string;
    specialization: string | string[];
    experience: string | number;
    instagram?: string;
  };
}