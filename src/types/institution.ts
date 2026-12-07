export type Language = 'km' | 'en';

export interface LocalizedText {
  km: string;
  en: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  kicker: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
}

export type NewsCategory =
  | 'all'
  | 'latest'
  | 'announcement'
  | 'press'
  | 'notification';

export interface NewsItem {
  id: string;
  category: Exclude<NewsCategory, 'all'>;
  featured?: boolean;
  date: string;
  readTime: LocalizedText;
  image: string;
  title: LocalizedText;
  summary: LocalizedText;
  body: {
    km: string[];
    en: string[];
  };
  referenceCode: string;
}

export type EventCategory =
  | 'all'
  | 'upcoming'
  | 'past'
  | 'meeting'
  | 'conference'
  | 'ceremony'
  | 'community';

export interface EventItem {
  id: string;
  status: 'upcoming' | 'past';
  type: 'meeting' | 'conference' | 'ceremony' | 'community';
  date: string;
  dayNumber: string;
  monthShort: LocalizedText;
  time: LocalizedText;
  location: LocalizedText;
  image: string;
  title: LocalizedText;
  description: LocalizedText;
  agenda: {
    km: string[];
    en: string[];
  };
}

export interface StaffProfile {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  email: string;
  tenure: LocalizedText;
}

export interface DepartmentUnit {
  id: string;
  code: string;
  name: LocalizedText;
  head: StaffProfile;
  summary: LocalizedText;
  mandate: {
    km: string[];
    en: string[];
  };
  divisions: LocalizedText[];
}

export type DocumentCategory =
  | 'all'
  | 'laws'
  | 'policies'
  | 'reports'
  | 'guidelines'
  | 'publications';

export interface InstitutionalDocument {
  id: string;
  category: Exclude<DocumentCategory, 'all'>;
  code: string;
  publishedDate: string;
  fileSize: string;
  pages: number;
  title: LocalizedText;
  description: LocalizedText;
  summaryBody: LocalizedText;
}

export type GalleryCategory =
  | 'all'
  | 'activities'
  | 'ceremonies'
  | 'meetings'
  | 'community'
  | 'videos';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  mediaType: 'photo' | 'video';
  duration?: string;
  date: string;
  image: string;
  title: LocalizedText;
  caption: LocalizedText;
}
