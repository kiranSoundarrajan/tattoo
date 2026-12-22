import mongoose, { Document, Schema } from 'mongoose';
import { baseDocTransform } from './transform';

export interface IArtistDocument extends Document {
  name: string;
  slug: string;
  title: string;
  bio: string;
  imageUrl: string;
  specialization: string[];
  experience: number;
  hourlyRate: number;
  rating: number;
  instagram?: string;
  facebook?: string;
  twitter?: string;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const artistSchema = new Schema<IArtistDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    title: {
      type: String,
      trim: true,
      default: 'Tattoo Artist',
    },
    bio: {
      type: String,
      required: true,
      trim: true,
    },
    imageUrl: {
      type: String,
      required: true,
      trim: true,
    },
    specialization: {
      type: [String],
      required: true,
      default: [],
    },
    experience: {
      type: Number,
      required: true,
      min: 0,
      max: 80,
    },
    hourlyRate: {
      type: Number,
      default: 200,
      min: 0,
    },
    rating: {
      type: Number,
      default: 5,
      min: 1,
      max: 5,
    },
    instagram: {
      type: String,
      trim: true,
    },
    facebook: {
      type: String,
      trim: true,
    },
    twitter: {
      type: String,
      trim: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    collection: 'artists',
    timestamps: true,
    toJSON: { transform: baseDocTransform },
    toObject: { transform: baseDocTransform },
  }
);

artistSchema.index({ isActive: 1, isFeatured: -1, createdAt: -1 });

const Artist = mongoose.model<IArtistDocument>('Artist', artistSchema);

export default Artist;
