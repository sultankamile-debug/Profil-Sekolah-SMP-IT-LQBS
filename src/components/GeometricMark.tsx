import { useState } from 'react';

interface SchoolLogoProps {
  logoUrl?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'dark' | 'light';
}

export function SchoolLogo({
  logoUrl,
  alt = "Logo SMP IT Lampung Qur'anic Boarding School",
  size = 'md',
  tone = 'dark',
}: SchoolLogoProps) {
  const [failed, setFailed] = useState(false);

  const dims =
    size === 'sm' ? 'w-11 h-11' : size === 'lg' ? 'w-16 h-16' : 'w-14 h-14';

  if (logoUrl && !failed) {
    return (
      <div
        className={`${dims} shrink-0 flex items-center justify-center rounded-sm overflow-hidden ${
          tone === 'light' ? 'bg-white p-1' : 'bg-white'
        }`}
      >
        <img
          src={logoUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  const strokeColor = tone === 'light' ? '#C59F4D' : '#0A3B2C';
  const fillBg = tone === 'light' ? 'rgba(197,159,77,0.12)' : '#E9F1ED';
  const innerStroke = tone === 'light' ? '#E6D3A3' : '#C59F4D';

  return (
    <div
      className={`${dims} shrink-0 flex items-center justify-center rounded-sm`}
      style={{ backgroundColor: fillBg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 48 48"
        className="w-4/5 h-4/5"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="10"
          y="10"
          width="28"
          height="28"
          stroke={strokeColor}
          strokeWidth="2"
        />
        <rect
          x="10"
          y="10"
          width="28"
          height="28"
          transform="rotate(45 24 24)"
          stroke={innerStroke}
          strokeWidth="1.8"
        />
        <circle cx="24" cy="24" r="6" stroke={strokeColor} strokeWidth="1.8" />
        <path
          d="M21 25.5L24 22.5L27 25.5"
          stroke={innerStroke}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function GeometricDivider({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const lineClass = tone === 'dark' ? 'bg-[#C59F4D]/35' : 'bg-[#DCE4E0]';
  const stroke = tone === 'dark' ? '#C59F4D' : '#8C6B23';

  return (
    <div className="flex items-center gap-4 my-6" aria-hidden="true">
      <div className={`h-px flex-1 ${lineClass}`} />
      <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
        <rect x="6" y="6" width="12" height="12" stroke={stroke} strokeWidth="1.3" />
        <rect
          x="6"
          y="6"
          width="12"
          height="12"
          transform="rotate(45 12 12)"
          stroke={stroke}
          strokeWidth="1.3"
        />
      </svg>
      <div className={`h-px flex-1 ${lineClass}`} />
    </div>
  );
}
