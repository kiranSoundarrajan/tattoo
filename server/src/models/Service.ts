import mongoose, { Document, Schema } from 'mongoose';
import { baseDocTransform } from './transform';

export interface IServiceDocument extends Document {
  title: string;
  slug: string;
  description: string;
  priceLabel: string;
  basePrice: number;
  duration: string;
  features: string[];
  popular: boolean;
  isActive: boolean;
  order: number;
  icon: string;
  createdAt: Date;
  updatedAt: Date;
}

const serviceSchema = new Schema<IServiceDocument>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 120,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    priceLabel: {
      type: String,
      required: true,
      trim: true,
    },
    basePrice: {
      type: Number,
      default: 0,
      min: 0,
    },
    duration: {
      type: String,
      required: true,
      trim: true,
    },
    features: {
      type: [String],
      default: [],
    },
    popular: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
    icon: {
      type: String,
      default: 'Palette',
      trim: true,
    },
  },
  {
    collection: 'services',
    timestamps: true,
    toJSON: { transform: baseDocTransform },
    toObject: { transform: baseDocTransform },
  }
);

serviceSchema.index({ isActive: 1, order: 1, createdAt: 1 });

const Service = mongoose.model<IServiceDocument>('Service', serviceSchema);

export default Service;
