import { useSchool } from '../contexts/SchoolContext';
import { buildWhatsappUrl, formatSocialHandle } from '../lib/utils';
import { SchoolLogo } from './GeometricMark';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenAdmin: () => void;
}

export function Footer({ onNavigateSection, onOpenAdmin }: FooterProps) {
  const { school } = useSchool();
  const year = new Date().getFullYear();
  const waUrl = buildWhatsappUrl(
    school.whatsapp,
    `Assalamu'alaikum ${school.schoolName}, saya ingin bertanya mengenai informasi sekolah.`
  );

  return (
    <footer className="bg-[#06281E] text-white border-t border-[#C59F4D]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <SchoolLogo logoUrl={school.logoUrl} size="md" tone="light" />
              <div>
                <p className="font-display text-2xl font-semibold text-white leading-tight">
                  {school.schoolName}
                </p>
                <p className="text-xs text-[#E6D3A3] mt-0.5">{school.footerTagline}</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#E9F1ED]/75 leading-relaxed max-w-sm">
              {school.address}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-[#E6D3A3] mb-4">
              Navigasi
            </p>
            <ul className="space-y-2.5 text-sm text-[#E9F1ED]/85">
              {[
                { id: 'beranda', label: 'Beranda' },
                { id: 'profil', label: 'Profil Sekolah' },
                { id: 'program', label: 'Program Keunggulan' },
                { id: 'fasilitas', label: 'Fasilitas & Galeri' },
                { id: 'kegiatan', label: 'Kegiatan & Prestasi' },
                { id: 'spmb', label: 'Pendaftaran SPMB' },
                { id: 'kontak', label: 'Kontak & Lokasi' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigateSection(link.id)}
                    className="hover:text-[#E6D3A3] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-[#E6D3A3] mb-4">
              Kontak &amp; Media Sosial
            </p>
            <div className="space-y-2 text-sm text-[#E9F1ED]/85">
              <p className="tabular-nums">
                WhatsApp:{' '}
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E6D3A3] underline underline-offset-4"
                >
                  {school.whatsapp}
                </a>
              </p>
              <p className="break-all">
                Email:{' '}
                <a href={`mailto:${school.email}`} className="hover:text-[#E6D3A3]">
                  {school.email}
                </a>
              </p>
            </div>
            <div className="mt-4 flex flex-col gap-1.5 text-sm text-[#E6D3A3]">
              {school.instagram && (
                <a
                  href={school.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Instagram: {formatSocialHandle('instagram', school.instagram)}
                </a>
              )}
              {school.facebook && (
                <a
                  href={school.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Facebook: {formatSocialHandle('facebook', school.facebook)}
                </a>
              )}
              {school.tiktok && (
                <a
                  href={school.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  TikTok: {formatSocialHandle('tiktok', school.tiktok)}
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E9F1ED]/65">
          <p className="tabular-nums">
            &copy; {year} {school.schoolName}. Seluruh hak cipta dilindungi.
          </p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="text-[#E6D3A3]/85 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
          >
            Portal Admin
          </button>
        </div>
      </div>
    </footer>
  );
}
