import { Model } from 'mongoose';
import { slugify } from './helpers';

/**
 * Generates a unique slug for any Mongoose model with a `slug` field.
 */
export const generateUniqueSlug = async (
  model: Model<any>,
  source: string,
  fallbackPrefix: string,
  excludeId?: string
): Promise<string> => {
  const base = slugify(source) || `${fallbackPrefix}-${Date.now()}`;
  let candidate = base;
  let counter = 1;

  while (true) {
    const existing = await model.findOne({ slug: candidate }).select('_id').lean();
    if (!existing || (excludeId && String((existing as any)._id) === excludeId)) {
      return candidate;
    }
    counter += 1;
    candidate = `${base}-${counter}`;
  }
};
