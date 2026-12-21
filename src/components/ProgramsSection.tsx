import { useState } from 'react';
import { BookOpenCheck, Check, Cpu, Globe2, ShieldCheck } from 'lucide-react';
import { CORE_PROGRAMS } from '../data/defaults';
import { SafeImage } from './SafeImage';

const PROGRAM_ICONS = {
  'islamic-character': ShieldCheck,
  'tahfidz-quran': BookOpenCheck,
  'coding-robotik': Cpu,
  'bilingual-bahasa': Globe2,
};

export function ProgramsSection() {
  const [selectedId, setSelectedId] = useState<string>(CORE_PROGRAMS[1].id);
  const activeProgram = CORE_PROGRAMS.find((p) => p.id === selectedId) || CORE_PROGRAMS[0];

  return (
    <section id="program" className="bg-[#F2F6F4] py-20 lg:py-28 border-y border-[#DCE4E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#8C6B23] mb-3">
              Program Keunggulan
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0A3B2C] leading-[1.15]">
              Empat Pilar Pendidikan Qur&apos;ani dan Teknologi
            </h2>
          </div>
          <p className="text-[15px] text-[#43574F] max-w-md leading-relaxed">
            Kurikulum terpadu yang mengasah adab, hafalan Al-Qur&apos;an, penguasaan bahasa asing,
            dan keterampilan digital masa depan.
          </p>
        </div>

        {/* 4 Interactive Program Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {CORE_PROGRAMS.map((program) => {
            const Icon = PROGRAM_ICONS[program.id as keyof typeof PROGRAM_ICONS] || BookOpenCheck;
            const isSelected = program.id === selectedId;

            return (
              <button
                key={program.id}
                type="button"
                onClick={() => setSelectedId(program.id)}
                className={`group text-left flex flex-col rounded-sm border transition-all duration-200 overflow-hidden cursor-pointer ${
                  isSelected
                    ? 'bg-[#0A3B2C] border-[#0A3B2C] text-white -translate-y-0.5'
                    : 'bg-white border-[#DCE4E0] text-[#11221B] hover:border-[#0F5A43] hover:-translate-y-0.5'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#06281E]">
                  <SafeImage
                    src={program.imageUrl}
                    alt={program.title}
                    fallbackTitle={program.fallbackLabel}
                    fallbackKind="program"
                    className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                      program.id === 'coding-robotik'
                        ? 'object-[center_22%]'
                        : program.id === 'bilingual-bahasa'
                          ? 'object-[center_20%]'
                          : 'object-center'
                    }`}
                  />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span
                      className={`font-display text-lg font-semibold tabular-nums ${
                        isSelected ? 'text-[#E6D3A3]' : 'text-[#8C6B23]'
                      }`}
                    >
                      {program.index}.
                    </span>
                    <Icon
                      className={`w-5 h-5 ${isSelected ? 'text-[#C59F4D]' : 'text-[#0F5A43]'}`}
                      strokeWidth={1.7}
                    />
                  </div>

                  <h3
                    className={`font-display text-2xl font-semibold leading-tight ${
                      isSelected ? 'text-white' : 'text-[#0A3B2C]'
                    }`}
                  >
                    {program.title}
                  </h3>
                  <p
                    className={`text-xs font-medium mt-1 ${
                      isSelected ? 'text-[#E6D3A3]' : 'text-[#647870]'
                    }`}
                  >
                    {program.subtitle}
                  </p>
                  <p
                    className={`text-sm leading-relaxed mt-3 flex-1 ${
                      isSelected ? 'text-[#E9F1ED]/90' : 'text-[#43574F]'
                    }`}
                  >
                    {program.description}
                  </p>
                  <span
                    className={`mt-5 text-xs font-semibold inline-flex items-center gap-1.5 ${
                      isSelected ? 'text-[#E6D3A3]' : 'text-[#0A3B2C]'
                    }`}
                  >
                    {isSelected ? 'Sedang Ditampilkan' : 'Lihat Rincian'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Expanded Focus Panel for Selected Program */}
        <div className="mt-8 bg-white border border-[#DCE4E0] rounded-sm p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#8C6B23]">
              Fokus Pembelajaran · {activeProgram.index}
            </p>
            <h3 className="font-display text-3xl font-semibold text-[#0A3B2C] mt-2">
              {activeProgram.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-[#43574F] mt-3">
              {activeProgram.description}
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeProgram.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 p-4 rounded-sm bg-[#FAFBF9] border border-[#DCE4E0]"
                >
                  <Check className="w-4 h-4 text-[#0F5A43] shrink-0 mt-0.5" strokeWidth={2.2} />
                  <span className="text-sm font-medium text-[#11221B] leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
