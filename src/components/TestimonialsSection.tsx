import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useSchool } from '../contexts/SchoolContext';

export function TestimonialsSection() {
  const { testimonials } = useSchool();
  const [index, setIndex] = useState(0);

  if (testimonials.length === 0) return null;

  const safeIndex = index % testimonials.length;
  const current = testimonials[safeIndex];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="bg-[#FAFBF9] py-20 lg:py-24 border-b border-[#DCE4E0]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold tracking-wider text-[#8C6B23] mb-2">
            Testimoni
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0A3B2C]">
            Suara Orang Tua, Wali Santri &amp; Alumni
          </h2>
        </div>

        <div className="bg-white border border-[#DCE4E0] rounded-sm p-8 sm:p-12 text-center">
          <Quote className="w-8 h-8 text-[#C59F4D] mx-auto mb-5" strokeWidth={1.4} />
          <blockquote className="font-display text-2xl sm:text-[28px] leading-[1.4] text-[#11221B] max-w-3xl mx-auto">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="mt-7">
            <p className="text-base font-semibold text-[#0A3B2C]">{current.name}</p>
            <p className="text-xs text-[#647870] mt-1">{current.role}</p>
          </div>

          {testimonials.length > 1 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                className="w-10 h-10 rounded-sm border border-[#DCE4E0] flex items-center justify-center text-[#0A3B2C] hover:bg-[#F2F6F4] transition-colors cursor-pointer"
                aria-label="Testimoni sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-medium text-[#647870] tabular-nums min-w-[48px]">
                {safeIndex + 1} / {testimonials.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                className="w-10 h-10 rounded-sm border border-[#DCE4E0] flex items-center justify-center text-[#0A3B2C] hover:bg-[#F2F6F4] transition-colors cursor-pointer"
                aria-label="Testimoni berikutnya"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
