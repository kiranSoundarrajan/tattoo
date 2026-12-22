import { useCallback, useEffect, useState } from 'react';
import { contentApi } from '../api/services';
import { useAppDispatch } from '../store/hooks';
import { setPageContentSection } from '../store/slices/contentSlice';
import { PageContentKey, SiteContentBundle } from '../types';

/**
 * Reusable editor hook for dynamic CMS pages (Home, About, Services meta, Settings).
 * Fetches from MongoDB, tracks saving/error/success states, and syncs live Redux cache.
 */
export const useContentEditor = <K extends PageContentKey>(
  key: K,
  successMessage = 'Changes saved and live!'
) => {
  const dispatch = useAppDispatch();
  const [form, setForm] = useState<SiteContentBundle[K] | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    contentApi
      .getByKey(key)
      .then((res) => {
        if (active) setForm(res.data);
      })
      .catch((err) => {
        if (active) setError(err.message || `Failed to load ${key} content`);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [key]);

  const save = useCallback(
    async (override?: SiteContentBundle[K]) => {
      const payload = override ?? form;
      if (!payload) return null;
      setSaving(true);
      setError('');
      setMessage('');
      try {
        const updated = await contentApi.update(key, payload);
        setForm(updated.data);
        dispatch(setPageContentSection({ key, data: updated.data }));
        setMessage(successMessage);
        return updated.data;
      } catch (err: any) {
        setError(err.message || 'Failed to save changes');
        return null;
      } finally {
        setSaving(false);
      }
    },
    [dispatch, form, key, successMessage]
  );

  return { form, setForm, loading, saving, error, setError, message, save };
};
