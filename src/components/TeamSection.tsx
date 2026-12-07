import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Stethoscope } from 'lucide-react';
import { TEAM_SPECIALTIES } from '../data/clinicData';

export function TeamSection() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleShift = (dir: -1 | 1) => {
    const next = Math.max(0, Math.min(TEAM_SPECIALTIES.length - 1, activeIndex + dir));
    setActiveIndex(next);
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 280, behavior: 'smooth' });
    }
  };

  return (
    <section id="team" className="px-5 sm:px-8 lg:px-14 py-14 sm:py-16 bg-white">
      {/* Header Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-6">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] leading-[1.1] tracking-tight">
            <span className="block font-normal text-[#9CA3AF]">Our</span>
            <span className="block font-bold text-[#14181F]">Clinical Departments</span>
          </h2>
        </div>
        <div className="lg:col-span-6 lg:max-w-[440px] lg:ml-auto">
          <p className="text-xs sm:text-[13px] leading-relaxed text-[#4B5563]">
            Toothscape &amp; Aesthetic Clinic organizes patient care across dedicated clinical
            disciplines. Verified practitioner names and credentials are added directly from
            official clinic records.
          </p>
        </div>
      </div>

      {/* Horizontal Specialty Cards matching screenshot color/monochrome alternation */}
      <div
        ref={scrollRef}
        className="mt-10 flex gap-5 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory"
      >
        {TEAM_SPECIALTIES.map((spec, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={spec.id}
              onClick={() => setActiveIndex(idx)}
              className="snap-start shrink-0 w-[235px] sm:w-[255px] lg:w-[265px] flex flex-col cursor-pointer group"
            >
              {/* Alternating Cyan / Monochrome Portrait Frame */}
              <div
                className={`aspect-[4/4.3] rounded-[20px] p-6 flex flex-col items-center justify-center text-center transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#D6F1FC] border border-[#9EDEF9]'
                    : 'bg-[#EFEFEF] border border-slate-200/80 grayscale'
                }`}
              >
                {/* Clean Clinical Portrait Silhouette Placeholder */}
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ${
                    isActive ? 'bg-white text-[#00B4F1]' : 'bg-white/80 text-slate-500'
                  }`}
                >
                  <Stethoscope className="w-9 h-9" aria-hidden="true" />
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                  Verified Profile Slot
                </p>
                <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                  {spec.focusSummary}
                </p>
              </div>

              {/* Title & Subtitle centered below card */}
              <div className="mt-3.5 text-center px-2">
                <h3
                  className={`text-sm sm:text-[15px] font-bold transition-colors ${
                    isActive ? 'text-[#00B4F1]' : 'text-[#14181F]'
                  }`}
                >
                  {spec.roleTitle}
                </h3>
                <p className="text-[11px] text-[#6B7280] mt-0.5">{spec.department}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Minimalist Slider Arrows matching screenshot */}
      <div className="mt-7 flex items-center gap-4">
        <button
          type="button"
          onClick={() => handleShift(-1)}
          disabled={activeIndex === 0}
          aria-label="Previous clinical department"
          className="p-2 text-slate-400 hover:text-[#14181F] disabled:opacity-40 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => handleShift(1)}
          disabled={activeIndex === TEAM_SPECIALTIES.length - 1}
          aria-label="Next clinical department"
          className="p-2 text-[#14181F] hover:text-[#00B4F1] disabled:opacity-40 transition-colors cursor-pointer"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
