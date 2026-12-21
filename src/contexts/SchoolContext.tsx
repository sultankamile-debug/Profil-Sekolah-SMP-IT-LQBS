import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_GALLERY,
  DEFAULT_NEWS,
  DEFAULT_SCHOOL_SETTINGS,
  DEFAULT_SPMB_SETTINGS,
  DEFAULT_TESTIMONIALS,
} from '../data/defaults';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  clearCachedAccessToken,
  getCachedAccessToken,
  signInWithGoogleSheets,
  signOutFirebase,
  testConnection,
} from '../lib/firebase';
import {
  checkIsRegisteredAdmin,
  fetchAchievements,
  fetchGallery,
  fetchNews,
  fetchSchoolSettings,
  fetchSpmbSettings,
  fetchTestimonials,
} from '../lib/schoolService';
import type {
  Achievement,
  GalleryItem,
  NewsArticle,
  SchoolSettings,
  SpmbSettings,
  Testimonial,
} from '../types/school';

interface SchoolContextValue {
  school: SchoolSettings;
  spmb: SpmbSettings;
  gallery: GalleryItem[];
  news: NewsArticle[];
  achievements: Achievement[];
  testimonials: Testimonial[];
  loadingContent: boolean;
  refreshContent: () => Promise<void>;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  sheetsAccessToken: string | null;
  loginWithGoogle: () => Promise<void>;
  reconnectGoogleSheets: () => Promise<string | null>;
  clearSheetsToken: () => void;
  logout: () => Promise<void>;
}

const SchoolContext = createContext<SchoolContextValue | null>(null);

export function SchoolProvider({ children }: { children: React.ReactNode }) {
  const [school, setSchool] = useState<SchoolSettings>(DEFAULT_SCHOOL_SETTINGS);
  const [spmb, setSpmb] = useState<SpmbSettings>(DEFAULT_SPMB_SETTINGS);
  const [gallery, setGallery] = useState<GalleryItem[]>(DEFAULT_GALLERY);
  const [news, setNews] = useState<NewsArticle[]>(DEFAULT_NEWS);
  const [achievements, setAchievements] = useState<Achievement[]>(DEFAULT_ACHIEVEMENTS);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(DEFAULT_TESTIMONIALS);
  const [loadingContent, setLoadingContent] = useState(true);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [sheetsAccessToken, setSheetsAccessToken] = useState<string | null>(null);

  const refreshContent = useCallback(async () => {
    setLoadingContent(true);
    try {
      const [
        schoolData,
        spmbData,
        galleryData,
        newsData,
        achievementsData,
        testimonialsData,
      ] = await Promise.all([
        fetchSchoolSettings(),
        fetchSpmbSettings(),
        fetchGallery(),
        fetchNews(),
        fetchAchievements(),
        fetchTestimonials(),
      ]);
      setSchool(schoolData);
      setSpmb(spmbData);
      setGallery(galleryData);
      setNews(newsData);
      setAchievements(achievementsData);
      setTestimonials(testimonialsData);
    } finally {
      setLoadingContent(false);
    }
  }, []);

  useEffect(() => {
    void testConnection();
    void refreshContent();
  }, [refreshContent]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser && nextUser.emailVerified) {
        setSheetsAccessToken(getCachedAccessToken());
        if (nextUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()) {
          setIsAdmin(true);
        } else {
          const registered = await checkIsRegisteredAdmin(nextUser.uid);
          setIsAdmin(registered);
        }
      } else {
        clearCachedAccessToken();
        setSheetsAccessToken(null);
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const loginWithGoogle = useCallback(async () => {
    const result = await signInWithGoogleSheets();
    setSheetsAccessToken(result.accessToken);
  }, []);

  const reconnectGoogleSheets = useCallback(async () => {
    const result = await signInWithGoogleSheets();
    setSheetsAccessToken(result.accessToken);
    return result.accessToken;
  }, []);

  const clearSheetsToken = useCallback(() => {
    clearCachedAccessToken();
    setSheetsAccessToken(null);
  }, []);

  const logout = useCallback(async () => {
    await signOutFirebase();
    setSheetsAccessToken(null);
  }, []);

  return (
    <SchoolContext.Provider
      value={{
        school,
        spmb,
        gallery,
        news,
        achievements,
        testimonials,
        loadingContent,
        refreshContent,
        user,
        authReady,
        isAdmin,
        sheetsAccessToken,
        loginWithGoogle,
        reconnectGoogleSheets,
        clearSheetsToken,
        logout,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
}

export function useSchool(): SchoolContextValue {
  const ctx = useContext(SchoolContext);
  if (!ctx) {
    throw new Error('useSchool harus digunakan di dalam SchoolProvider.');
  }
  return ctx;
}
