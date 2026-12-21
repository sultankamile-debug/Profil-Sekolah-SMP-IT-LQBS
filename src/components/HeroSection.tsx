import { ArrowRight } from 'lucide-react';
import { useSchool } from '../contexts/SchoolContext';
import { ASSETS } from '../data/defaults';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onNavigateSection: (sectionId: string) => void;
}

const PILLARS = [
  'Sekolah Islam Terpadu',
  'Program Boarding School',
  "Pendidikan Al-Qur'an",
  'Coding & Robotik',
  'Bahasa Arab & Inggris',
];

export function HeroSection({ onNavigateSection }: HeroSectionProps) {
  const { school } = useSchool();

  return (
    <section id="beranda" className="bg-white">
      {/* Main architectural full-bleed hero frame */}
      <div className="relative min-h-[580px] lg:min-h-[660px] flex items-end lg:items-center overflow-hidden bg-[#06281E]">
        <div className="absolute inset-0">
          <SafeImage
            src={school.heroImageUrl || ASSETS.heroCampus}
            alt="Masjid SMP IT Lampung Qur'anic Boarding School"
            className="w-full h-full object-cover object-[center_45%]"
            fallbackTitle={school.schoolName}
          />
          {/* Measured high-contrast emerald scrim ensuring >= 4.5:1 text contrast */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#041D15]/92 via-[#06281E]/75 to-[#06281E]/30"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#041D15]/80 via-transparent to-[#041D15]/25"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-wide text-[#E6D3A3] mb-4">
              {school.schoolName}
              <span aria-hidden="true" className="mx-2.5 text-[#C59F4D]">
                ·
              </span>
              {school.tagline}
            </p>

            <h1
              className="font-display font-semibold text-white leading-[1.12] tracking-tight"
              style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)' }}
            >
              {school.heroTitle}
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#E9F1ED]/92 max-w-2xl">
              {school.heroSubtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigateSection('spmb')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#06281E] bg-[#C59F4D] hover:bg-[#D5B263] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <span>Daftar Sekarang</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateSection('profil')}
                className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-white border border-white/55 hover:bg-white/10 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                Profil Sekolah
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Institutional Pillar Strip directly below hero */}
      <div className="bg-[#FAFBF9] border-b border-[#DCE4E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#DCE4E0]">
            {PILLARS.map((label, idx) => (
              <div
                key={label}
                className="py-5 px-2 sm:px-5 first:sm:pl-0 flex items-center gap-3"
              >
                <span className="font-display text-lg font-semibold text-[#8C6B23] tabular-nums shrink-0">
                  0{idx + 1}
                </span>
                <span className="text-sm font-medium text-[#11221B] leading-snug">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
