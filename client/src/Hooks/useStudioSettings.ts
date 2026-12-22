import { useMemo } from 'react';
import { useAppSelector } from '../store/hooks';
import { StudioSettings } from '../types';
import { CONTACT_INFO, SOCIAL_LINKS } from '../utils/constants';

/**
 * Single source of truth for dynamic studio settings across Navbar, Footer,
 * Contact, Map, and CTA. Automatically falls back to sensible defaults.
 */
export const useStudioSettings = (): StudioSettings => {
  const settings = useAppSelector((state) => state.content.content?.settings);

  return useMemo(
    () => ({
      studioName: settings?.studioName || 'Ink Masters Tattoo Studio',
      tagline:
        settings?.tagline ||
        'Premium tattoo studio offering custom designs with award-winning artists.',
      address: settings?.address || CONTACT_INFO.ADDRESS,
      phone: settings?.phone || CONTACT_INFO.PHONE,
      email: settings?.email || CONTACT_INFO.EMAIL,
      hours: settings?.hours || CONTACT_INFO.HOURS,
      instagram: settings?.instagram || SOCIAL_LINKS.INSTAGRAM,
      facebook: settings?.facebook || SOCIAL_LINKS.FACEBOOK,
      twitter: settings?.twitter || SOCIAL_LINKS.TWITTER,
    }),
    [settings]
  );
};
