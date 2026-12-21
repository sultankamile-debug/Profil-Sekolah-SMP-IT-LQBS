import { MessageCircle } from 'lucide-react';
import { useSchool } from '../contexts/SchoolContext';
import { buildWhatsappUrl } from '../lib/utils';

export function FloatingWhatsApp() {
  const { school } = useSchool();
  const waUrl = buildWhatsappUrl(
    school.whatsapp,
    `Assalamu'alaikum panitia ${school.schoolName}, saya ingin bertanya mengenai informasi sekolah dan SPMB.`
  );

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Panitia +62811-7973-1113"
      title="WhatsApp Panitia: +62811-7973-1113"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 sm:px-5 rounded-full bg-[#0A3B2C] text-white border border-[#C59F4D]/60 shadow-lg hover:bg-[#0F5A43] transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="w-5 h-5 text-[#E6D3A3] shrink-0" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap tabular-nums">
        WhatsApp Panitia
      </span>
    </a>
  );
}
