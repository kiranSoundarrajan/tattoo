import mongoose, { Document, Schema } from 'mongoose';
import { baseDocTransform } from './transform';

export interface IGalleryDocument extends Document {
  title: string;
  description: string;
  imageUrl: string;
  type: 'image' | 'video';
  category: string;
  artistId?: mongoose.Types.ObjectId | null;
  tags: string[];
  views: number;
  likes: number;
  isFeatured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const gallerySchema = new Schema<IGalleryDocument>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 200,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    imageUrl: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ['image', 'video'],
      default: 'image',
    },
    category: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    artistId: {
      type: Schema.Types.ObjectId,
      ref: 'Artist',
      default: null,
    },
    tags: {
      type: [String],
      default: [],
    },
    views: {
      type: Number,
      default: 0,
      min: 0,
    },
    likes: {
      type: Number,
      default: 0,
      min: 0,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  {
    collection: 'gallery',
    timestamps: true,
    toJSON: { transform: baseDocTransform },
    toObject: { transform: baseDocTransform },
  }
);

gallerySchema.index({ category: 1, createdAt: -1 });
gallerySchema.index({ artistId: 1, createdAt: -1 });
gallerySchema.index({ isFeatured: -1, createdAt: -1 });

const Gallery = mongoose.model<IGalleryDocument>('Gallery', gallerySchema);

export default Gallery;
