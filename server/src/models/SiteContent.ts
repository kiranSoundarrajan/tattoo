import mongoose, { Document, Schema } from 'mongoose';
import { PAGE_CONTENT_KEYS, PageContentKey } from '../constants/permissions';
import { baseDocTransform } from './transform';

export interface ISiteContentDocument extends Document {
  pageKey: PageContentKey;
  data: Record<string, unknown>;
  updatedBy?: mongoose.Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

const siteContentSchema = new Schema<ISiteContentDocument>(
  {
    pageKey: {
      type: String,
      required: true,
      unique: true,
      enum: [...PAGE_CONTENT_KEYS],
    },
    data: {
      type: Schema.Types.Mixed,
      required: true,
      default: {},
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    collection: 'site_contents',
    timestamps: true,
    toJSON: { transform: baseDocTransform },
    toObject: { transform: baseDocTransform },
  }
);

const SiteContent = mongoose.model<ISiteContentDocument>('SiteContent', siteContentSchema);

export default SiteContent;
