export interface SchoolSettings {
  schoolName: string;
  shortName: string;
  tagline: string;
  footerTagline: string;
  logoUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImageUrl: string;
  history: string;
  vision: string;
  missions: string[];
  goals: string[];
  principalName: string;
  principalTitle: string;
  principalGreeting: string;
  campusCulture: string;
  identityNpsn: string;
  identityAccreditation: string;
  identityStatus: string;
  identityProgram: string;
  address: string;
  whatsapp: string;
  email: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  mapsEmbedUrl: string;
  mapsLink: string;
  updatedAt?: unknown;
}

export interface SpmbSettings {
  title: string;
  subtitle: string;
  academicYear: string;
  isOpen: boolean;
  overview: string;
  requirements: string[];
  flowSteps: string[];
  feeInfo: string;
  scheduleInfo: string;
  note: string;
  sheetsId?: string;
  sheetsUrl?: string;
  sheetsTitle?: string;
  updatedAt?: unknown;
}

export type GalleryCategory = 'fasilitas' | 'kegiatan' | 'prestasi' | 'lingkungan';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  description: string;
  imageUrl: string;
  facilityKey?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type NewsCategory = 'berita' | 'kegiatan' | 'pengumuman';

export interface NewsArticle {
  id: string;
  title: string;
  category: NewsCategory;
  summary: string;
  content: string;
  imageUrl: string;
  authorName: string;
  publishedDate: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Achievement {
  id: string;
  title: string;
  studentName: string;
  eventName: string;
  level: string;
  year: string;
  description: string;
  imageUrl: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  isSample: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type RegistrationStatus = 'baru' | 'dihubungi' | 'terverifikasi' | 'diterima' | 'arsip';

export interface Registration {
  id: string;
  studentName: string;
  birthPlace: string;
  birthDate: string;
  gender: 'Laki-laki' | 'Perempuan';
  previousSchool: string;
  parentName: string;
  whatsapp: string;
  address: string;
  notes?: string;
  status: RegistrationStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AdminUser {
  id: string;
  uid: string;
  email: string;
  role: 'admin' | 'super_admin';
  displayName?: string;
  createdAt?: unknown;
}
