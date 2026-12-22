export interface StatEntry {
  value: string;
  label: string;
}

export interface TestimonialEntry {
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface ValueEntry {
  title: string;
  description: string;
  icon: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface HomeContent {
  badgeText: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  heroImageUrl: string;
  stats: StatEntry[];
  ctaTitle: string;
  ctaSubtitle: string;
  testimonials: TestimonialEntry[];
  ratingSummary: string;
  reviewCount: string;
}

export interface AboutContent {
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  storyTitle: string;
  storyParagraphs: string[];
  storyImageUrl: string;
  values: ValueEntry[];
  stats: StatEntry[];
  teamTitle: string;
  teamSubtitle: string;
  teamParagraphs: string[];
}

export interface ServicesMetaContent {
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  processSteps: ProcessStep[];
  safetyTitle: string;
  safetyItems: string[];
  safetyImageUrl: string;
}

export interface StudioSettings {
  studioName: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  instagram: string;
  facebook: string;
  twitter: string;
}

export interface SiteContentBundle {
  home: HomeContent;
  about: AboutContent;
  services_meta: ServicesMetaContent;
  settings: StudioSettings;
}

export type PageContentKey = keyof SiteContentBundle;
