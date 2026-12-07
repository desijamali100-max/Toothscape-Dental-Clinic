import { useState } from 'react';
import { Camera, ExternalLink } from 'lucide-react';
import type { ClinicPhoto } from '../types/clinic';

interface AboutSectionProps {
  photos: ClinicPhoto[];
  photosUri?: string;
}

const VISION_SLIDES = [
  {
    label: 'Our Vision',
    text: 'At Toothscape & Aesthetic Clinic in Mirpur Khas, our vision is to combine clinical precision with gentle, patient-first care so every visit feels calm, transparent, and welcoming.',
  },
  {
    label: 'Clinical Hygiene',
    text: 'Every dental suite follows structured sterilization protocols, modern diagnostic imaging, and conservative treatment planning tailored to long-term oral health.',
  },
  {
    label: 'Aesthetic Precision',
    text: 'From orthodontic alignment to cosmetic smile design, we balance functional bite stability with natural aesthetic results.',
  },
];

interface PhotoSlotProps {
  photo?: ClinicPhoto;
  slotTitle: string;
  slotSubtitle: string;
  className?: string;
}

function ClinicPhotoSlot({ photo, slotTitle, slotSubtitle, className = '' }: PhotoSlotProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (photo && !imgFailed) {
    const primaryAttribution = photo.authorAttributions?.[0];
    return (
      <div className={`relative overflow-hidden rounded-[20px] bg-[#EBF8FE] ${className}`}>
        <img
          src={photo.proxyUrl}
          alt={`Toothscape & Aesthetic Clinic — ${slotTitle}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
        {primaryAttribution && (
          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-2 bg-slate-900/65 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg text-[10px]">
            <span className="truncate">Google Maps Photo · {primaryAttribution.displayName}</span>
            {primaryAttribution.uri && (
              <a
                href={primaryAttribution.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 underline hover:text-[#9EDEF9]"
                aria-label={`Photo attribution: ${primaryAttribution.displayName}`}
              >
                Credit
              </a>
            )}
          </div>
        )}
      </div>
    );
  }

  // Clearly identified clinic photo placeholder when Google Places photo is unavailable
  return (
    <div
      className={`relative overflow-hidden rounded-[20px] bg-gradient-to-br from-[#F3F8FB] to-[#E6F2F9] border border-[#D4E9F7] flex flex-col items-center justify-center p-5 text-center ${className}`}
    >
      <div className="w-10 h-10 rounded-full bg-white/90 border border-[#BCE8FB] flex items-center justify-center text-[#0095CC] mb-2.5 shadow-xs">
        <Camera className="w-4 h-4" aria-hidden="true" />
      </div>
      <p className="text-xs font-bold text-[#14181F]">{slotTitle}</p>
      <p className="text-[11px] text-slate-500 mt-1 max-w-[200px] leading-snug">{slotSubtitle}</p>
      <span className="mt-2.5 text-[10px] font-medium text-[#0095CC]">
        Google Business Photo Placeholder
      </span>
    </div>
  );
}

export function AboutSection({ photos, photosUri }: AboutSectionProps) {
  const [visionIndex, setVisionIndex] = useState(0);
  const currentVision = VISION_SLIDES[visionIndex];

  return (
    <section id="about" className="px-5 sm:px-8 lg:px-14 py-14 sm:py-16 lg:py-20 bg-white">
      {/* Top Row Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] leading-[1.1] tracking-tight">
            <span className="block font-normal text-[#9CA3AF]">About</span>
            <span className="block font-bold text-[#14181F]">Toothscape Clinic</span>
          </h2>
        </div>

        <div className="lg:col-span-6 lg:max-w-[440px] lg:ml-auto">
          <p className="text-xs font-bold text-[#F24E1E] tracking-wide">{currentVision.label}</p>
          <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#4B5563]">
            {currentVision.text}
          </p>

          {/* Vision Switcher Dots matching screenshot */}
          <div className="mt-4 flex items-center gap-1.5" role="tablist" aria-label="Clinic vision statements">
            {VISION_SLIDES.map((slide, idx) => (
              <button
                key={slide.label}
                type="button"
                role="tab"
                aria-selected={idx === visionIndex}
                aria-label={`View ${slide.label}`}
                onClick={() => setVisionIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  idx === visionIndex ? 'w-5 bg-[#F24E1E]' : 'w-1.5 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Asymmetrical 4-Frame Collage matching screenshot proportions */}
      <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        {/* Left Collage Column */}
        <div className="md:col-span-6 flex flex-col gap-4 sm:gap-5 relative">
          {/* Top-Left Wide Landscape */}
          <ClinicPhotoSlot
            photo={photos[0]}
            slotTitle="Treatment Suite & Dental Chair"
            slotSubtitle="Mirpur Khas facility photo loads automatically from Google Places."
            className="h-[190px] sm:h-[220px] w-full"
          />

          {/* Bottom-Left Offset Image + Floating Labels */}
          <div className="relative md:pl-16">
            {/* Floating Labels mirroring screenshot */}
            <div className="hidden sm:flex items-center justify-center bg-[#D6F0FC] text-[#14181F] text-[11px] font-semibold px-3 py-1 rounded-lg absolute -top-3 left-2 z-10 shadow-xs">
              Dental Care
            </div>
            <div className="hidden sm:flex items-center justify-center bg-[#FDECE6] text-[#14181F] text-[11px] font-semibold px-3 py-1 rounded-lg absolute bottom-12 left-0 -rotate-90 origin-center z-10 shadow-xs">
              Dental Treatments
            </div>
            <ClinicPhotoSlot
              photo={photos[1]}
              slotTitle="Reception & Patient Lounge"
              slotSubtitle="Official clinic interior & consultation space."
              className="h-[220px] sm:h-[245px] w-full"
            />
          </div>
        </div>

        {/* Right Collage Column */}
        <div className="md:col-span-6 flex flex-col gap-4 sm:gap-5 relative">
          {/* Top-Right Offset Image + Vertical Label */}
          <div className="relative md:pr-14">
            <div className="hidden sm:flex items-center justify-center bg-[#FDECE6] text-[#14181F] text-[11px] font-semibold px-3 py-1 rounded-lg absolute top-10 right-2 -rotate-90 origin-center z-10 shadow-xs">
              Aesthetic Care
            </div>
            <ClinicPhotoSlot
              photo={photos[2]}
              slotTitle="Clinic Exterior & Entrance"
              slotSubtitle="G2G8+82W, Mirpur Khas, Sindh, Pakistan."
              className="h-[220px] sm:h-[245px] w-full"
            />
          </div>

          {/* Bottom-Right Wide Landscape + Floating Label */}
          <div className="relative">
            <div className="hidden sm:flex items-center justify-center bg-[#D6F0FC] text-[#14181F] text-[11px] font-semibold px-3 py-1 rounded-lg absolute -top-3 right-10 z-10 shadow-xs">
              Teeth Alignment
            </div>
            <ClinicPhotoSlot
              photo={photos[3]}
              slotTitle="Sterilization & Diagnostics"
              slotSubtitle="Dedicated equipment and clinical hygiene zone."
              className="h-[190px] sm:h-[220px] w-full"
            />
          </div>
        </div>
      </div>

      {photosUri && (
        <div className="mt-5 flex justify-end">
          <a
            href={photosUri}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0095CC] hover:text-[#14181F] transition-colors"
          >
            <span>View verified clinic photos on Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </section>
  );
}
