import { DEFAULT_SITE_CONTENT } from '../constants/defaultContent';
import { PAGE_CONTENT_KEYS, PageContentKey } from '../constants/permissions';
import SiteContent from '../models/SiteContent';
import { AppError } from '../utils/apiResponse';

const CONTENT_KEY_SET: ReadonlySet<string> = new Set(PAGE_CONTENT_KEYS);

class SiteContentService {
  isValidKey(key: string): key is PageContentKey {
    return CONTENT_KEY_SET.has(key);
  }

  async getContentByKey(key: PageContentKey) {
    const doc = await SiteContent.findOne({ pageKey: key }).lean();
    return {
      pageKey: key,
      data: {
        ...DEFAULT_SITE_CONTENT[key],
        ...(doc?.data || {}),
      },
      updatedAt: doc?.updatedAt || null,
    };
  }

  async getAllContent() {
    const docs = await SiteContent.find({
      pageKey: { $in: [...PAGE_CONTENT_KEYS] },
    }).lean();

    const docMap = new Map<string, Record<string, unknown>>();
    for (const doc of docs) {
      docMap.set(doc.pageKey, doc.data || {});
    }

    const result: Record<string, Record<string, unknown>> = {};
    for (const key of PAGE_CONTENT_KEYS) {
      result[key] = {
        ...DEFAULT_SITE_CONTENT[key],
        ...(docMap.get(key) || {}),
      };
    }
    return result;
  }

  async upsertContent(
    key: PageContentKey,
    data: Record<string, unknown>,
    updatedBy?: string
  ) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new AppError('Content data must be a valid object', 400);
    }

    const merged = {
      ...DEFAULT_SITE_CONTENT[key],
      ...data,
    };

    const doc = await SiteContent.findOneAndUpdate(
      { pageKey: key },
      { pageKey: key, data: merged, updatedBy: updatedBy || null },
      { upsert: true, returnDocument: 'after', runValidators: true }
    ).lean();

    return {
      pageKey: key,
      data: doc.data,
      updatedAt: doc.updatedAt,
    };
  }
}

export default new SiteContentService();
