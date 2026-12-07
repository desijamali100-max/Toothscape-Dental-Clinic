import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TREATMENTS } from '../data/clinicData';
import type { TreatmentItem } from '../types/clinic';
import { TreatmentIllustration } from './DentalArtwork';

interface TreatmentsSectionProps {
  onSelectTreatment: (serviceName: string) => void;
}

function TreatmentCardVisual({ item }: { item: TreatmentItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!item.imageSrc || imgFailed) {
    return (
      <div className="mt-6 pt-2 flex items-end justify-center">
        <TreatmentIllustration type={item.illustrationType} />
      </div>
    );
  }

  const isPortrait = item.id === 'braces' || item.id === 'aligners';

  return (
    <div className="relative mt-2 -mx-5 -mb-5 h-[225px] overflow-hidden rounded-b-[20px]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-10 z-10"
        style={{
          background: `linear-gradient(to bottom, ${item.bgColor} 0%, transparent 100%)`,
        }}
      />
      <img
        src={item.imageSrc}
        alt={item.imageAlt ?? item.title}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
          isPortrait ? 'object-cover object-top' : 'object-contain object-center px-3 pb-2'
        }`}
      />
    </div>
  );
}

export function TreatmentsSection({ onSelectTreatment }: TreatmentsSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0.32);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(1);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    setScrollProgress(Math.min(1, Math.max(0.2, 0.2 + ratio * 0.8)));
  };

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 300, behavior: 'smooth' });
  };

  return (
    <section id="treatments" className="px-5 sm:px-8 lg:px-14 py-12 sm:py-16 bg-white">
      {/* Header Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-6">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] leading-[1.1] tracking-tight">
            <span className="block font-normal text-[#9CA3AF]">Available</span>
            <span className="block font-bold text-[#14181F]">Treatments</span>
          </h2>
        </div>
        <div className="lg:col-span-6 lg:max-w-[440px] lg:ml-auto">
          <p className="text-xs sm:text-[13px] leading-relaxed text-[#4B5563]">
            At Toothscape &amp; Aesthetic Clinic, we provide preventive cleanings, orthodontics,
            restorative prosthetics, implants, and cosmetic dental treatments tailored to your
            oral health goals.
          </p>
        </div>
      </div>

      {/* Horizontal Pastel Cards Track */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="mt-9 flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory"
      >
        {TREATMENTS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectTreatment(item.serviceOption)}
            style={{ backgroundColor: item.bgColor }}
            className="snap-start shrink-0 w-[250px] sm:w-[270px] lg:w-[275px] min-h-[375px] rounded-[20px] p-5 flex flex-col justify-between text-left transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B4F1] cursor-pointer group overflow-hidden"
          >
            <div className="relative z-20">
              <h3 className="text-lg sm:text-[19px] font-bold text-[#14181F] group-hover:text-[#F24E1E] transition-colors">
                {item.title}
              </h3>

              {/* Small clean treatment labels */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block rounded-lg bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-[#374151] shadow-2xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <TreatmentCardVisual item={item} />
          </button>
        ))}
      </div>

      {/* Progress Track & Subtle Slider Controls */}
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="relative flex-1 h-[3px] bg-slate-200 rounded-full overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-[#00B4F1] rounded-full transition-all duration-200"
            style={{ width: `${Math.round(scrollProgress * 100)}%` }}
          />
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous treatments"
            className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:border-[#00B4F1] hover:text-[#00B4F1] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next treatments"
            className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:border-[#00B4F1] hover:text-[#00B4F1] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
