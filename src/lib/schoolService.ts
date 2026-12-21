import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_GALLERY,
  DEFAULT_NEWS,
  DEFAULT_SCHOOL_SETTINGS,
  DEFAULT_SPMB_SETTINGS,
  DEFAULT_TESTIMONIALS,
} from '../data/defaults';
import type {
  Achievement,
  AdminUser,
  GalleryItem,
  NewsArticle,
  Registration,
  RegistrationStatus,
  SchoolSettings,
  SpmbSettings,
  Testimonial,
} from '../types/school';
import { db, handleFirestoreError, OperationType } from './firebase';

export async function fetchSchoolSettings(): Promise<SchoolSettings> {
  try {
    const snap = await getDoc(doc(db, 'settings', 'school'));
    if (snap.exists()) {
      const raw = snap.data() as Partial<SchoolSettings>;
      const merged: SchoolSettings = { ...DEFAULT_SCHOOL_SETTINGS, ...raw };

      if (!raw.principalName || raw.principalName === 'Nama Kepala Sekolah (Dapat Diperbarui)') {
        merged.principalName = DEFAULT_SCHOOL_SETTINGS.principalName;
      }
      if (!raw.identityNpsn || raw.identityNpsn === 'Dapat diperbarui admin') {
        merged.identityNpsn = DEFAULT_SCHOOL_SETTINGS.identityNpsn;
      }
      if (
        !raw.address ||
        raw.address === 'Lampung, Indonesia (Alamat lengkap dapat diperbarui melalui Dashboard Admin)'
      ) {
        merged.address = DEFAULT_SCHOOL_SETTINGS.address;
      }
      if (!raw.whatsapp || raw.whatsapp.replace(/\D/g, '') === '6281200000000') {
        merged.whatsapp = DEFAULT_SCHOOL_SETTINGS.whatsapp;
      }
      if (!raw.email || raw.email === 'info@lqbs-lampung.sch.id') {
        merged.email = DEFAULT_SCHOOL_SETTINGS.email;
      }
      if (!raw.instagram) merged.instagram = DEFAULT_SCHOOL_SETTINGS.instagram;
      if (!raw.facebook) merged.facebook = DEFAULT_SCHOOL_SETTINGS.facebook;
      if (!raw.tiktok) merged.tiktok = DEFAULT_SCHOOL_SETTINGS.tiktok;
      if (!raw.mapsEmbedUrl || raw.mapsEmbedUrl.includes('Bandar+Lampung')) {
        merged.mapsEmbedUrl = DEFAULT_SCHOOL_SETTINGS.mapsEmbedUrl;
        merged.mapsLink = DEFAULT_SCHOOL_SETTINGS.mapsLink;
      }
      if (!raw.logoUrl) {
        merged.logoUrl = DEFAULT_SCHOOL_SETTINGS.logoUrl;
      }
      if (
        !raw.heroImageUrl ||
        raw.heroImageUrl.includes('/src/assets/images/hero_campus_')
      ) {
        merged.heroImageUrl = DEFAULT_SCHOOL_SETTINGS.heroImageUrl;
      }
      merged.identityAccreditation = '';
      return merged;
    }
    return DEFAULT_SCHOOL_SETTINGS;
  } catch (error) {
    console.warn('Menggunakan data profil default sementara:', error);
    return DEFAULT_SCHOOL_SETTINGS;
  }
}

export async function saveSchoolSettings(data: SchoolSettings): Promise<void> {
  const path = 'settings/school';
  try {
    const payload = {
      schoolName: data.schoolName.trim().slice(0, 140),
      shortName: data.shortName.trim().slice(0, 40),
      tagline: data.tagline.trim().slice(0, 100),
      footerTagline: (data.footerTagline || '').trim().slice(0, 120),
      logoUrl: (data.logoUrl || '').slice(0, 450000),
      heroTitle: data.heroTitle.trim().slice(0, 180),
      heroSubtitle: data.heroSubtitle.trim().slice(0, 300),
      heroImageUrl: (data.heroImageUrl || '').slice(0, 450000),
      history: (data.history || '').trim().slice(0, 4000),
      vision: data.vision.trim().slice(0, 600),
      missions: (data.missions || []).map((m) => m.trim()).filter(Boolean).slice(0, 15),
      goals: (data.goals || []).map((g) => g.trim()).filter(Boolean).slice(0, 15),
      principalName: (data.principalName || '').trim().slice(0, 120),
      principalTitle: (data.principalTitle || '').trim().slice(0, 120),
      principalGreeting: (data.principalGreeting || '').trim().slice(0, 4000),
      campusCulture: (data.campusCulture || '').trim().slice(0, 3000),
      identityNpsn: (data.identityNpsn || '').trim().slice(0, 40),
      identityAccreditation: (data.identityAccreditation || '').trim().slice(0, 80),
      identityStatus: (data.identityStatus || '').trim().slice(0, 80),
      identityProgram: (data.identityProgram || '').trim().slice(0, 120),
      address: (data.address || '').trim().slice(0, 300),
      whatsapp: (data.whatsapp || '').trim().slice(0, 24),
      email: (data.email || '').trim().slice(0, 140),
      instagram: (data.instagram || '').trim().slice(0, 200),
      facebook: (data.facebook || '').trim().slice(0, 200),
      tiktok: (data.tiktok || '').trim().slice(0, 200),
      mapsEmbedUrl: (data.mapsEmbedUrl || '').trim().slice(0, 1000),
      mapsLink: (data.mapsLink || '').trim().slice(0, 500),
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'settings', 'school'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchSpmbSettings(): Promise<SpmbSettings> {
  try {
    const snap = await getDoc(doc(db, 'settings', 'spmb'));
    if (snap.exists()) {
      return { ...DEFAULT_SPMB_SETTINGS, ...(snap.data() as Partial<SpmbSettings>) };
    }
    return DEFAULT_SPMB_SETTINGS;
  } catch (error) {
    console.warn('Menggunakan informasi SPMB default sementara:', error);
    return DEFAULT_SPMB_SETTINGS;
  }
}

export async function saveSpmbSettings(data: SpmbSettings): Promise<void> {
  const path = 'settings/spmb';
  try {
    const payload = {
      title: data.title.trim().slice(0, 180),
      subtitle: data.subtitle.trim().slice(0, 200),
      academicYear: (data.academicYear || '').trim().slice(0, 60),
      isOpen: Boolean(data.isOpen),
      overview: (data.overview || '').trim().slice(0, 2000),
      requirements: (data.requirements || []).map((r) => r.trim()).filter(Boolean).slice(0, 20),
      flowSteps: (data.flowSteps || []).map((s) => s.trim()).filter(Boolean).slice(0, 12),
      feeInfo: (data.feeInfo || '').trim().slice(0, 2000),
      scheduleInfo: (data.scheduleInfo || '').trim().slice(0, 2000),
      note: (data.note || '').trim().slice(0, 1000),
      sheetsId: (data.sheetsId || '').trim().slice(0, 120),
      sheetsUrl: (data.sheetsUrl || '').trim().slice(0, 300),
      sheetsTitle: (data.sheetsTitle || '').trim().slice(0, 160),
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'settings', 'spmb'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchGallery(): Promise<GalleryItem[]> {
  try {
    const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'), limit(48));
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_GALLERY;
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<GalleryItem, 'id'>) }));
  } catch (error) {
    console.warn('Gagal memuat galeri dari Firestore, menampilkan galeri bawaan:', error);
    return DEFAULT_GALLERY;
  }
}

export async function createGalleryItem(
  item: Omit<GalleryItem, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const path = 'gallery';
  try {
    const ref = await addDoc(collection(db, 'gallery'), {
      title: item.title.trim().slice(0, 140),
      category: item.category,
      description: (item.description || '').trim().slice(0, 500),
      imageUrl: item.imageUrl.slice(0, 450000),
      facilityKey: (item.facilityKey || '').trim().slice(0, 60),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteGalleryItem(id: string): Promise<void> {
  const path = `gallery/${id}`;
  try {
    await deleteDoc(doc(db, 'gallery', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchNews(): Promise<NewsArticle[]> {
  try {
    const q = query(collection(db, 'news'), orderBy('createdAt', 'desc'), limit(30));
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_NEWS;
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<NewsArticle, 'id'>) }));
  } catch (error) {
    console.warn('Gagal memuat berita:', error);
    return DEFAULT_NEWS;
  }
}

export async function createNewsArticle(
  article: Omit<NewsArticle, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const path = 'news';
  try {
    const ref = await addDoc(collection(db, 'news'), {
      title: article.title.trim().slice(0, 180),
      category: article.category,
      summary: article.summary.trim().slice(0, 400),
      content: article.content.trim().slice(0, 6000),
      imageUrl: (article.imageUrl || '').slice(0, 450000),
      authorName: (article.authorName || 'Admin Sekolah').trim().slice(0, 120),
      publishedDate: article.publishedDate.trim().slice(0, 30),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateNewsArticle(
  id: string,
  article: Partial<Omit<NewsArticle, 'id' | 'createdAt' | 'updatedAt'>>
): Promise<void> {
  const path = `news/${id}`;
  try {
    await updateDoc(doc(db, 'news', id), {
      ...(article.title !== undefined && { title: article.title.trim().slice(0, 180) }),
      ...(article.category !== undefined && { category: article.category }),
      ...(article.summary !== undefined && { summary: article.summary.trim().slice(0, 400) }),
      ...(article.content !== undefined && { content: article.content.trim().slice(0, 6000) }),
      ...(article.imageUrl !== undefined && { imageUrl: article.imageUrl.slice(0, 450000) }),
      ...(article.authorName !== undefined && {
        authorName: article.authorName.trim().slice(0, 120),
      }),
      ...(article.publishedDate !== undefined && {
        publishedDate: article.publishedDate.trim().slice(0, 30),
      }),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteNewsArticle(id: string): Promise<void> {
  const path = `news/${id}`;
  try {
    await deleteDoc(doc(db, 'news', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchAchievements(): Promise<Achievement[]> {
  try {
    const q = query(collection(db, 'achievements'), orderBy('createdAt', 'desc'), limit(30));
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_ACHIEVEMENTS;
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Achievement, 'id'>) }));
  } catch (error) {
    console.warn('Gagal memuat prestasi:', error);
    return DEFAULT_ACHIEVEMENTS;
  }
}

export async function createAchievement(
  item: Omit<Achievement, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const path = 'achievements';
  try {
    const ref = await addDoc(collection(db, 'achievements'), {
      title: item.title.trim().slice(0, 180),
      studentName: (item.studentName || '').trim().slice(0, 120),
      eventName: item.eventName.trim().slice(0, 160),
      level: (item.level || '').trim().slice(0, 80),
      year: item.year.trim().slice(0, 12),
      description: (item.description || '').trim().slice(0, 500),
      imageUrl: (item.imageUrl || '').slice(0, 450000),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteAchievement(id: string): Promise<void> {
  const path = `achievements/${id}`;
  try {
    await deleteDoc(doc(db, 'achievements', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchTestimonials(): Promise<Testimonial[]> {
  try {
    const q = query(collection(db, 'testimonials'), orderBy('createdAt', 'desc'), limit(20));
    const snap = await getDocs(q);
    if (snap.empty) return DEFAULT_TESTIMONIALS;
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Testimonial, 'id'>) }));
  } catch (error) {
    console.warn('Gagal memuat testimoni:', error);
    return DEFAULT_TESTIMONIALS;
  }
}

export async function createTestimonial(
  item: Omit<Testimonial, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const path = 'testimonials';
  try {
    const ref = await addDoc(collection(db, 'testimonials'), {
      name: item.name.trim().slice(0, 120),
      role: item.role.trim().slice(0, 120),
      quote: item.quote.trim().slice(0, 700),
      isSample: Boolean(item.isSample),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteTestimonial(id: string): Promise<void> {
  const path = `testimonials/${id}`;
  try {
    await deleteDoc(doc(db, 'testimonials', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function submitRegistration(
  form: Omit<Registration, 'id' | 'status' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const path = 'registrations';
  try {
    const ref = await addDoc(collection(db, 'registrations'), {
      studentName: form.studentName.trim().slice(0, 120),
      birthPlace: form.birthPlace.trim().slice(0, 80),
      birthDate: form.birthDate.trim().slice(0, 20),
      gender: form.gender,
      previousSchool: form.previousSchool.trim().slice(0, 120),
      parentName: form.parentName.trim().slice(0, 120),
      whatsapp: form.whatsapp.trim().slice(0, 24),
      address: form.address.trim().slice(0, 400),
      notes: (form.notes || '').trim().slice(0, 500),
      status: 'baru' as RegistrationStatus,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchRegistrations(): Promise<Registration[]> {
  const path = 'registrations';
  try {
    const q = query(collection(db, 'registrations'), orderBy('createdAt', 'desc'), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Registration, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateRegistrationStatus(
  id: string,
  status: RegistrationStatus,
  notes?: string
): Promise<void> {
  const path = `registrations/${id}`;
  try {
    await updateDoc(doc(db, 'registrations', id), {
      status,
      ...(notes !== undefined && { notes: notes.trim().slice(0, 500) }),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteRegistration(id: string): Promise<void> {
  const path = `registrations/${id}`;
  try {
    await deleteDoc(doc(db, 'registrations', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function checkIsRegisteredAdmin(uid: string): Promise<boolean> {
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function fetchAdmins(): Promise<AdminUser[]> {
  const path = 'admins';
  try {
    const q = query(collection(db, 'admins'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AdminUser, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}
