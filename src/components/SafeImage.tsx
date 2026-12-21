import { useState } from 'react';
import { BookOpen, Building2, Cpu, Utensils } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackKind?: 'classroom' | 'dining' | 'program' | 'general';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  fallbackKind = 'general',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={className}
      />
    );
  }

  const Icon =
    fallbackKind === 'dining'
      ? Utensils
      : fallbackKind === 'classroom'
        ? BookOpen
        : fallbackKind === 'program'
          ? Cpu
          : Building2;

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#0A3B2C] via-[#0D4A37] to-[#06281E] islamic-lattice-dark flex flex-col items-center justify-center p-6 text-center text-white">
      <div className="w-12 h-12 rounded-sm border border-[#C59F4D]/50 flex items-center justify-center mb-3 text-[#E6D3A3]">
        <Icon className="w-6 h-6" strokeWidth={1.6} />
      </div>
      <p className="font-display text-xl font-semibold tracking-tight text-white">
        {fallbackTitle || alt}
      </p>
      <p className="text-xs text-[#E6D3A3]/85 mt-1">
        Foto dapat diperbarui melalui Dashboard Admin
      </p>
    </div>
  );
}
