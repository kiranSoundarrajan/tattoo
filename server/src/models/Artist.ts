// src/models/Artist.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IArtistDocument extends Document {
  name: string;
  bio: string;
  photoUrl: string;
  specialization: string[];
  experience: number;
  instagram?: string;
  createdAt: Date;
  updatedAt: Date;
}

const transformDoc = (_doc: unknown, ret: Record<string, unknown>) => {
  ret.id = String(ret._id);
  delete ret._id;
  delete ret.__v;
  return ret;
};

const artistSchema = new Schema<IArtistDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    bio: {
      type: String,
      required: true,
    },
    photoUrl: {
      type: String,
      required: true,
    },
    specialization: {
      type: [String],
      required: true,
      default: [],
    },
    experience: {
      type: Number,
      required: true,
    },
    instagram: {
      type: String,
      trim: true,
    },
  },
  {
    collection: 'artists',
    timestamps: true,
    toJSON: { transform: transformDoc },
    toObject: { transform: transformDoc },
  }
);

const Artist = mongoose.model<IArtistDocument>('Artist', artistSchema);

export default Artist;
