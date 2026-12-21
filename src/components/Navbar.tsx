import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useSchool } from '../contexts/SchoolContext';
import { SchoolLogo } from './GeometricMark';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenAdmin: () => void;
  isAdminView: boolean;
}

const NAV_ITEMS = [
  { id: 'profil', label: 'Profil' },
  { id: 'program', label: 'Program' },
  { id: 'fasilitas', label: 'Fasilitas' },
  { id: 'kegiatan', label: 'Kegiatan' },
  { id: 'kontak', label: 'Kontak' },
];

export function Navbar({ onNavigateSection, onOpenAdmin, isAdminView }: NavbarProps) {
  const { school } = useSchool();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#DCE4E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand lockup (single line) */}
        <button
          type="button"
          onClick={() => handleLink('beranda')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 cursor-pointer group"
        >
          <SchoolLogo logoUrl={school.logoUrl} size="sm" tone="dark" />
          <span className="font-display text-xl sm:text-[22px] font-bold tracking-tight text-[#0A3B2C] whitespace-nowrap shrink-0">
            {school.shortName}
          </span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#43574F]"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLink(item.id)}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#0A3B2C] transition-colors cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#C59F4D] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          {isAdminView ? (
            <button
              type="button"
              onClick={() => handleLink('beranda')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0A3B2C] rounded-sm hover:bg-[#0F5A43] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Lihat Website
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleLink('spmb')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0A3B2C] rounded-sm hover:bg-[#0F5A43] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Daftar SPMB
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#DCE4E0] text-[#0A3B2C] hover:bg-[#F2F6F4] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#DCE4E0] px-4 pb-5 pt-2">
          <nav aria-label="Navigasi seluler" className="flex flex-col divide-y divide-[#DCE4E0]/70">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLink(item.id)}
                className="py-3.5 text-left text-base font-medium text-[#11221B] hover:text-[#0A3B2C] min-h-[44px] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
              className="py-3.5 text-left text-sm font-medium text-[#647870] hover:text-[#0A3B2C] min-h-[44px] cursor-pointer"
            >
              Portal Admin
            </button>
          </nav>
          <button
            type="button"
            onClick={() => handleLink('spmb')}
            className="mt-4 w-full py-3 text-sm font-semibold text-white bg-[#0A3B2C] rounded-sm hover:bg-[#0F5A43] transition-colors min-h-[44px] cursor-pointer"
          >
            Daftar SPMB Sekarang
          </button>
        </div>
      )}
    </header>
  );
}
