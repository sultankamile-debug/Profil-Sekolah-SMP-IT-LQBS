import { useEffect, useMemo, useState } from 'react';
import {
  BedDouble,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Monitor,
  Landmark,
  Trophy,
  Utensils,
  X,
  ZoomIn,
} from 'lucide-react';
import { useSchool } from '../contexts/SchoolContext';
import { DEFAULT_FACILITIES } from '../data/defaults';
import type { GalleryCategory, GalleryItem } from '../types/school';
import { SafeImage } from './SafeImage';

const FACILITY_ICONS: Record<string, typeof BookOpen> = {
  'ruang-kelas': BookOpen,
  asrama: BedDouble,
  'dapur-ruang-makan': Utensils,
  'lab-komputer': Monitor,
  masjid: Landmark,
  'lapangan-futsal': Trophy,
};

const FILTER_OPTIONS: { id: 'semua' | GalleryCategory; label: string }[] = [
  { id: 'semua', label: 'Semua Foto' },
  { id: 'fasilitas', label: 'Fasilitas' },
  { id: 'kegiatan', label: 'Kegiatan' },
  { id: 'prestasi', label: 'Prestasi' },
  { id: 'lingkungan', label: 'Lingkungan' },
];

export function FacilitiesSection() {
  const { gallery } = useSchool();
  const [filter, setFilter] = useState<'semua' | GalleryCategory>('semua');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Merge admin-uploaded gallery photos matching facilityKey with default 6 facilities
  const facilities = useMemo(() => {
    return DEFAULT_FACILITIES.map((fac) => {
      const matched = gallery.find((g) => g.facilityKey === fac.key && g.imageUrl);
      return {
        ...fac,
        imageUrl: matched?.imageUrl || fac.imageUrl,
      };
    });
  }, [gallery]);

  const filteredGallery = useMemo(() => {
    if (filter === 'semua') return gallery;
    return gallery.filter((item) => item.category === filter);
  }, [gallery, filter]);

  const activePhoto: GalleryItem | null =
    lightboxIndex !== null && filteredGallery[lightboxIndex]
      ? filteredGallery[lightboxIndex]
      : null;

  const openFacilityInLightbox = (fac: { name: string; description: string; imageUrl: string }) => {
    if (!fac.imageUrl) return;
    const idx = filteredGallery.findIndex((g) => g.imageUrl === fac.imageUrl);
    if (idx !== -1) {
      setLightboxIndex(idx);
    } else {
      setFilter('semua');
      const allIdx = gallery.findIndex((g) => g.imageUrl === fac.imageUrl);
      if (allIdx !== -1) setLightboxIndex(allIdx);
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredGallery.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredGallery.length) % filteredGallery.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredGallery.length]);

  return (
    <section id="fasilitas" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#8C6B23] mb-3">
            Fasilitas Sekolah
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0A3B2C] leading-[1.15]">
            Sarana Nyaman untuk Belajar, Beribadah, dan Berkarya
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#43574F]">
            Enam fasilitas utama dirancang mendukung keseharian santri dalam lingkungan boarding
            school yang tertata, bersih, dan asri.
          </p>
        </div>

        {/* 6 Core Facilities Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {facilities.map((fac) => {
            const Icon = FACILITY_ICONS[fac.key] || BookOpen;
            const fallbackKind =
              fac.key === 'dapur-ruang-makan'
                ? 'dining'
                : fac.key === 'ruang-kelas'
                  ? 'classroom'
                  : 'general';

            return (
              <article
                key={fac.key}
                className="group bg-[#FAFBF9] border border-[#DCE4E0] rounded-sm overflow-hidden flex flex-col"
              >
                <div
                  onClick={() => openFacilityInLightbox(fac)}
                  className={`relative aspect-[4/3] w-full overflow-hidden bg-[#06281E] ${
                    fac.imageUrl ? 'cursor-pointer' : ''
                  }`}
                >
                  <SafeImage
                    src={fac.imageUrl}
                    alt={fac.name}
                    fallbackTitle={fac.name}
                    fallbackKind={fallbackKind}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {fac.imageUrl && (
                    <div className="absolute inset-0 bg-[#06281E]/0 group-hover:bg-[#06281E]/35 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-white/95 text-[#0A3B2C] text-xs font-semibold">
                        <ZoomIn className="w-3.5 h-3.5" />
                        Perbesar
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2.5 mb-2">
                    <Icon className="w-4 h-4 text-[#8C6B23] shrink-0" strokeWidth={1.8} />
                    <h3 className="font-display text-2xl font-semibold text-[#0A3B2C]">
                      {fac.name}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#43574F]">{fac.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Photo Gallery with Lightbox */}
        <div className="mt-20 pt-14 border-t border-[#DCE4E0]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#8C6B23] mb-2">
                Galeri Dokumentasi
              </p>
              <h3 className="font-display text-3xl font-semibold text-[#0A3B2C]">
                Potret Lingkungan &amp; Aktivitas Santri
              </h3>
            </div>

            {/* Interactive Filter Control (Buttons allowed by design system) */}
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F2F6F4] border border-[#DCE4E0] rounded-sm"
              role="tablist"
              aria-label="Filter galeri foto"
            >
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === opt.id}
                  onClick={() => {
                    setFilter(opt.id);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === opt.id
                      ? 'bg-[#0A3B2C] text-white'
                      : 'text-[#43574F] hover:text-[#0A3B2C]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {filteredGallery.length === 0 ? (
            <div className="mt-8 p-10 text-center bg-[#FAFBF9] border border-[#DCE4E0] rounded-sm">
              <p className="text-sm text-[#647870]">
                Belum ada foto pada kategori ini. Foto dapat ditambahkan melalui Dashboard Admin.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredGallery.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#06281E] text-left cursor-pointer"
                >
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#041D15]/85 via-[#041D15]/20 to-transparent flex flex-col justify-end p-5">
                    <p className="text-xs text-[#E6D3A3] capitalize">{item.category}</p>
                    <p className="font-display text-xl font-semibold text-white leading-snug mt-0.5">
                      {item.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#041D15]/95 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 w-11 h-11 rounded-sm bg-white/10 text-white hover:bg-white/20 flex items-center justify-center cursor-pointer"
            aria-label="Tutup tampilan foto"
          >
            <X className="w-5 h-5" />
          </button>

          {filteredGallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length
                  );
                }}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm bg-white/10 text-white hover:bg-white/20 flex items-center justify-center cursor-pointer"
                aria-label="Foto sebelumnya"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % filteredGallery.length);
                }}
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm bg-white/10 text-white hover:bg-white/20 flex items-center justify-center cursor-pointer"
                aria-label="Foto berikutnya"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            className="max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-h-[72vh] overflow-hidden rounded-sm bg-[#06281E]">
              <SafeImage
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                fallbackTitle={activePhoto.title}
                className="w-full max-h-[72vh] object-contain mx-auto"
              />
            </div>
            <div className="mt-4 text-center max-w-2xl">
              <p className="text-xs text-[#E6D3A3] capitalize">
                {activePhoto.category}
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                <span className="tabular-nums">
                  {lightboxIndex + 1} / {filteredGallery.length}
                </span>
              </p>
              <h4 className="font-display text-2xl font-semibold text-white mt-1">
                {activePhoto.title}
              </h4>
              {activePhoto.description && (
                <p className="text-sm text-[#E9F1ED]/85 mt-1.5">{activePhoto.description}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
