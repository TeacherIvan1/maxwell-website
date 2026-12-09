export type ChapterId =
  | 'inicio'
  | 'identidad'
  | 'indicadores'
  | 'propuesta'
  | 'eventos-2026'
  | 'admisiones';

export interface ChapterItem {
  number: string;
  id: ChapterId;
  title: string;
  subtitle: string;
  shortLabel: string;
}

export interface PhotoRef {
  src: string;
  alt: string;
  objectPosition?: string;
}

export interface PillarItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  accent: 'crimson' | 'navy' | 'gold';
}

export interface RadialIndicatorItem {
  id: string;
  code: string;
  metric: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: readonly string[];
  photo: PhotoRef;
  targetSection: ChapterId;
  ctaLabel: string;
}

export interface EducationalLevelItem {
  id: 'primaria' | 'secundaria';
  badge: string;
  title: string;
  grades: string;
  shift: string;
  lead: string;
  pillars: readonly {
    title: string;
    description: string;
  }[];
  photos: readonly PhotoRef[];
}

export interface SignatureProgramItem {
  number: string;
  title: string;
  category: string;
  description: string;
}

export type EventCategory2026 =
  | 'Liderazgo y Oratoria'
  | 'Ciencia y Tecnología'
  | 'Arte y Teatro'
  | 'Comunidad y Desfiles';

export interface Event2026Item {
  id: string;
  slug: string;
  title: string;
  category: EventCategory2026;
  eventType: string;
  dateLabel: string;
  excerpt: string;
  description: string;
  leadPhoto: PhotoRef;
  gallery: readonly PhotoRef[];
}

export interface CourseOptionGroup {
  groupLabel: string;
  options: readonly string[];
}

export type AdmissionTrackId = 'nuevo' | 'traslado' | 'regular';

export interface AdmissionStep {
  stepNumber: number;
  title: string;
  description: string;
  icon: 'form' | 'docs' | 'payment' | 'interview';
  documents?: readonly string[];
}

export interface AdmissionTrack {
  id: AdmissionTrackId;
  label: string;
  badge: string;
  summary: string;
  steps: readonly AdmissionStep[];
}

export interface AuthorityItem {
  name: string;
  role: string;
  bio: string;
}

export interface FacultyGuideItem {
  grade: string;
  teachers: string;
}

export interface SocialLinkItem {
  id: 'facebook' | 'instagram' | 'tiktok' | 'youtube';
  label: string;
  handle: string;
  url: string;
  ariaLabel: string;
}

export interface SearchableEntry {
  id: string;
  title: string;
  category: string;
  snippet: string;
  action: 'scroll' | 'whatsapp' | 'event';
  targetId?: string;
  eventId?: string;
}
