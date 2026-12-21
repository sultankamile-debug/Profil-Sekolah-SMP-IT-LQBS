import { useState } from 'react';
import { Award, X } from 'lucide-react';
import { useSchool } from '../contexts/SchoolContext';
import { ACTIVITY_AREAS } from '../data/defaults';
import { formatIndonesianDate } from '../lib/utils';
import type { NewsArticle } from '../types/school';
import { SafeImage } from './SafeImage';

export function ActivitiesSection() {
  const { news, achievements } = useSchool();
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  return (
    <section id="kegiatan" className="bg-[#F2F6F4] py-20 lg:py-28 border-t border-[#DCE4E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#8C6B23] mb-3">
            Kegiatan &amp; Prestasi
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0A3B2C] leading-[1.15]">
            Dinamika Kehidupan Santri dan Pencapaian Siswa
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#43574F]">
            Beragam aktivitas pembinaan ibadah, literasi Al-Qur&apos;an, sains, teknologi,
            olahraga, serta kepramukaan menjadi ruang tumbuh bagi setiap santri.
          </p>
        </div>

        {/* 8 Core Activity Areas */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#DCE4E0] bg-white">
          {ACTIVITY_AREAS.map((area, idx) => (
            <div
              key={area}
              className="p-6 border-r border-b border-[#DCE4E0] flex flex-col justify-between min-h-[112px]"
            >
              <span className="font-display text-lg font-semibold text-[#8C6B23] tabular-nums">
                0{idx + 1}.
              </span>
              <p className="text-[15px] font-semibold text-[#11221B] mt-3 leading-snug">
                {area}
              </p>
            </div>
          ))}
        </div>

        {/* Prestasi Siswa */}
        <div className="mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#8C6B23] mb-1">
                Apresiasi Santri
              </p>
              <h3 className="font-display text-3xl font-semibold text-[#0A3B2C]">
                Prestasi Siswa
              </h3>
            </div>
          </div>

          {achievements.length === 0 ? (
            <div className="bg-white border border-[#DCE4E0] rounded-sm p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="w-12 h-12 rounded-sm bg-[#F6EFE0] text-[#8C6B23] flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" strokeWidth={1.7} />
              </div>
              <div>
                <h4 className="font-display text-xl font-semibold text-[#0A3B2C]">
                  Dokumentasi Prestasi Siap Diperbarui
                </h4>
                <p className="text-sm text-[#43574F] mt-1 leading-relaxed max-w-2xl">
                  Daftar prestasi resmi siswa beserta foto kegiatan, nama kompetisi, dan keterangan
                  pencapaian dapat ditambahkan langsung oleh administrator melalui Dashboard Admin.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-[#DCE4E0] rounded-sm overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#06281E]">
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.title}
                      fallbackTitle={item.eventName}
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-xs text-[#647870] tabular-nums">
                      {item.level ? `${item.level} · ` : ''}
                      {item.year}
                    </p>
                    <h4 className="font-display text-2xl font-semibold text-[#0A3B2C] mt-1.5 leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-sm font-medium text-[#11221B] mt-2">{item.eventName}</p>
                    {item.studentName && (
                      <p className="text-xs text-[#647870] mt-1">Santri: {item.studentName}</p>
                    )}
                    {item.description && (
                      <p className="text-sm text-[#43574F] leading-relaxed mt-3">
                        {item.description}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Berita & Artikel Sekolah */}
        <div className="mt-16 pt-14 border-t border-[#DCE4E0]">
          <div className="mb-7">
            <p className="text-xs font-semibold tracking-wider text-[#8C6B23] mb-1">
              Kabar Sekolah
            </p>
            <h3 className="font-display text-3xl font-semibold text-[#0A3B2C]">
              Berita, Kegiatan &amp; Pengumuman
            </h3>
          </div>

          {news.length === 0 ? (
            <div className="bg-white border border-[#DCE4E0] rounded-sm p-8 sm:p-10">
              <p className="text-sm text-[#43574F] leading-relaxed max-w-2xl">
                Belum ada berita atau artikel yang dipublikasikan. Pengelola sekolah dapat
                menerbitkan kabar kegiatan, dokumentasi, dan pengumuman resmi melalui Dashboard
                Admin.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {news.map((article) => (
                <article
                  key={article.id}
                  className="bg-white border border-[#DCE4E0] rounded-sm overflow-hidden flex flex-col"
                >
                  {article.imageUrl && (
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#06281E]">
                      <SafeImage
                        src={article.imageUrl}
                        alt={article.title}
                        fallbackTitle={article.title}
                      />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-xs text-[#647870] capitalize tabular-nums">
                      {article.category}
                      <span aria-hidden="true" className="mx-2">
                        ·
                      </span>
                      {formatIndonesianDate(article.publishedDate)}
                    </p>
                    <h4 className="font-display text-2xl font-semibold text-[#0A3B2C] mt-1.5 leading-snug">
                      {article.title}
                    </h4>
                    <p className="text-sm text-[#43574F] leading-relaxed mt-3 flex-1">
                      {article.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="mt-5 self-start text-sm font-semibold text-[#0A3B2C] underline underline-offset-4 decoration-[#C59F4D] hover:text-[#0F5A43] cursor-pointer"
                    >
                      Baca Selengkapnya
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#041D15]/80 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-white rounded-sm max-w-2xl w-full max-h-[88vh] overflow-y-auto border border-[#DCE4E0]"
            onClick={(e) => e.stopPropagation()}
          >
            {activeArticle.imageUrl && (
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#06281E]">
                <SafeImage
                  src={activeArticle.imageUrl}
                  alt={activeArticle.title}
                  fallbackTitle={activeArticle.title}
                />
              </div>
            )}
            <div className="p-6 sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <p className="text-xs text-[#647870] capitalize tabular-nums">
                  {activeArticle.category}
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  {formatIndonesianDate(activeArticle.publishedDate)}
                  {activeArticle.authorName ? ` · ${activeArticle.authorName}` : ''}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="p-1.5 text-[#43574F] hover:text-[#0A3B2C] cursor-pointer"
                  aria-label="Tutup artikel"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <h3 className="font-display text-3xl font-semibold text-[#0A3B2C] mt-3 leading-tight">
                {activeArticle.title}
              </h3>
              <div className="mt-5 space-y-4 text-[15.5px] leading-[1.8] text-[#43574F] whitespace-pre-line">
                {activeArticle.content}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
