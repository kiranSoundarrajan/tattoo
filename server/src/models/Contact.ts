// src/models/Contact.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IContactDocument extends Document {
  name: string;
  phone: string;
  email: string;
  message?: string;
  createdAt: Date;
  updatedAt: Date;
}

const transformDoc = (_doc: unknown, ret: Record<string, unknown>) => {
  ret.id = String(ret._id);
  delete ret._id;
  delete ret.__v;
  return ret;
};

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
    message: {
      type: String,
    },
  },
  {
    collection: 'contacts',
    timestamps: true,
    toJSON: { transform: transformDoc },
    toObject: { transform: transformDoc },
  }
);

const Contact = mongoose.model<IContactDocument>('Contact', contactSchema);

export default Contact;
