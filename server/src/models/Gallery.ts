// src/models/Gallery.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IGalleryDocument extends Document {
  title: string;
  description?: string;
  imageUrl: string;
  type: 'image' | 'video';
  category: string;
  createdAt: Date;
  updatedAt: Date;
}

const transformDoc = (_doc: unknown, ret: Record<string, unknown>) => {
  ret.id = String(ret._id);
  delete ret._id;
  delete ret.__v;
  return ret;
};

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
    },
    imageUrl: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['image', 'video'],
      required: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    collection: 'gallery',
    timestamps: true,
    toJSON: { transform: transformDoc },
    toObject: { transform: transformDoc },
  }
);

const Gallery = mongoose.model<IGalleryDocument>('Gallery', gallerySchema);

export default Gallery;
