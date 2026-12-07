import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SunglassesTooth } from './DentalArtwork';

interface ConsultationBannerProps {
  onBookClick: () => void;
}

export function ConsultationBanner({ onBookClick }: ConsultationBannerProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="px-5 sm:px-8 lg:px-14 py-6 bg-white">
      <div
        className="relative overflow-hidden rounded-[24px] px-7 sm:px-12 lg:px-16 py-8 sm:py-10 flex flex-col md:flex-row items-center justify-between gap-8"
        style={{
          background: 'linear-gradient(95deg, #EFF9FE 0%, #D9F1FD 55%, #BCE8FB 100%)',
        }}
      >
        <div className="max-w-lg z-10 text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold leading-[1.15] tracking-tight text-[#14181F]">
            Book <span className="text-[#00B4F1]">Dental Consultation</span>
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-[#4B5563]">
            Schedule an in-clinic dental or aesthetic assessment at Toothscape &amp; Aesthetic
            Clinic, G2G8+82W, Mirpur Khas.
          </p>
          <button
            type="button"
            onClick={onBookClick}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#F24E1E] hover:bg-[#D94115] text-white px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-sm transition-transform duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap"
          >
            <span>BOOK NOW</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="shrink-0 flex justify-center md:justify-end md:-my-4">
          {!imgFailed ? (
            <div
              className="relative w-[220px] sm:w-[255px] lg:w-[285px] aspect-square flex items-center justify-center"
              style={{
                maskImage: 'linear-gradient(to bottom, black 88%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 88%, transparent 100%)',
              }}
            >
              <img
                src="/src/assets/images/consultation_tooth_sunglasses_cutout.png"
                alt="Photorealistic 3D tooth wearing orange sunglasses"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-contain select-none drop-shadow-[0_14px_24px_rgba(0,115,175,0.18)]"
              />
            </div>
          ) : (
            <SunglassesTooth />
          )}
        </div>
      </div>
    </section>
  );
}
