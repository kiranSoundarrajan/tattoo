import mongoose, { Document, Schema } from 'mongoose';
import { baseDocTransform } from './transform';

export interface IContactDocument extends Document {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const contactSchema = new Schema<IContactDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email'],
    },
    subject: {
      type: String,
      trim: true,
      default: 'General Inquiry',
      maxlength: 200,
    },
    message: {
      type: String,
      trim: true,
      default: '',
    },
    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    collection: 'contacts',
    timestamps: true,
    toJSON: { transform: baseDocTransform },
    toObject: { transform: baseDocTransform },
  }
);

contactSchema.index({ isRead: 1, createdAt: -1 });

const Contact = mongoose.model<IContactDocument>('Contact', contactSchema);

export default Contact;
