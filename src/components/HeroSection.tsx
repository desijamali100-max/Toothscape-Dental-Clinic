import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import type { ClinicPlaceData } from '../types/clinic';
import { HeroToothSplash } from './DentalArtwork';

interface HeroSectionProps {
  place: ClinicPlaceData | null;
  placeLoading: boolean;
  onBookClick: () => void;
}

export function HeroSection({ place, placeLoading, onBookClick }: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const ratingText =
    place?.rating !== null && place?.rating !== undefined
      ? `${place.rating.toFixed(1)} ★`
      : placeLoading
        ? 'Live'
        : 'Google Maps';

  const reviewCountLabel =
    place?.userRatingCount !== null && place?.userRatingCount !== undefined
      ? `${place.userRatingCount} Verified Google Reviews`
      : 'Verified Clinic Listing';

  const phoneDisplay = place?.internationalPhoneNumber || CLINIC_INFO.phoneDisplay;
  const addressDisplay = place?.shortFormattedAddress || CLINIC_INFO.addressLine;
  const isOpen24Hours =
    place?.openingHours?.weekdayDescriptions?.some((d) =>
      d.toLowerCase().includes('24 hours')
    ) ?? false;
  const hoursHighlight = isOpen24Hours
    ? 'Open 24 Hours'
    : place?.openingHours?.openNow
      ? 'Open Now'
      : 'Call for Timings';

  return (
    <section id="home" className="px-4 sm:px-6 lg:px-8 pb-6 bg-white">
      <div
        className="relative overflow-hidden rounded-[24px] px-5 sm:px-10 lg:px-14 pt-6 sm:pt-8 pb-8 sm:pb-12"
        style={{
          background:
            'radial-gradient(circle at 52% 48%, #FFFFFF 0%, #D9F3FD 38%, #BCE8FB 78%, #A2DDF9 100%)',
        }}
      >
        {/* Giant Condensed Uppercase Headline */}
        <h1 className="font-display uppercase text-center leading-[0.88] tracking-[0.015em] text-[clamp(2.85rem,9.2vw,7.4rem)] select-none relative z-0">
          <span className="text-white/85 drop-shadow-[0_1px_0_rgba(0,180,241,0.18)]">EVERY </span>
          <span className="text-[#00B4F1]">SMILE MATTERS</span>
        </h1>

        {/* Main 3-Column Visual Composition */}
        <div className="relative mt-4 lg:mt-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4">
          {/* Left Floating Info Card & CTA */}
          <div className="lg:col-span-4 order-2 lg:order-1 flex flex-col items-start gap-5 z-10">
            <div className="bg-white/65 backdrop-blur-md border border-white/80 rounded-2xl p-5 shadow-[0_8px_30px_rgba(0,140,210,0.08)] max-w-[330px]">
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#374151] font-medium">
                Toothscape &amp; Aesthetic Clinic delivers modern dental care, orthodontics, and
                aesthetic smile treatments in a calm, sterile environment in Mirpur Khas.
              </p>
            </div>

            <div className="pl-1">
              <p className="text-[11px] font-medium text-slate-600">{hoursHighlight}</p>
              <p className="text-xs sm:text-[13px] font-bold text-[#14181F] mt-0.5">
                {addressDisplay}
              </p>
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-block text-xs font-bold text-[#0095CC] hover:underline mt-0.5 tabular-nums"
              >
                {phoneDisplay}
              </a>
            </div>

            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#F24E1E] hover:bg-[#D94115] text-white px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-transform duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap"
            >
              <span>BOOK APPOINTMENT</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Center Photorealistic 3D Tooth + Blue Splash (transparent cutout) */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center items-center -mt-2 lg:-mt-12 z-10">
            {!heroImgFailed ? (
              <div className="relative w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[440px] aspect-square flex items-center justify-center">
                <img
                  src="/src/assets/images/hero_tooth_splash_cutout.png"
                  alt="Photorealistic 3D porcelain tooth with dynamic blue water splash"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-contain select-none drop-shadow-[0_18px_28px_rgba(0,110,175,0.22)]"
                />
              </div>
            ) : (
              <HeroToothSplash />
            )}
          </div>

          {/* Right Verified Clinic Facts Stack */}
          <div className="lg:col-span-3 order-3 flex flex-row lg:flex-col justify-between lg:justify-center gap-4 lg:gap-7 z-10 flex-wrap">
            <div>
              <p className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-[#F24E1E] leading-tight tabular-nums">
                {ratingText}
              </p>
              <p className="text-[11px] sm:text-xs font-medium text-[#14181F] mt-0.5">
                {reviewCountLabel}
              </p>
            </div>

            <div>
              <p className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-[#F24E1E] leading-tight tabular-nums">
                {CLINIC_INFO.plusCode}
              </p>
              <p className="text-[11px] sm:text-xs font-medium text-[#14181F] mt-0.5">
                Mirpur Khas, Sindh
              </p>
            </div>

            <div>
              <p className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-[#F24E1E] leading-tight tabular-nums">
                {isOpen24Hours ? '24 Hours' : '0332'}
              </p>
              <p className="text-[11px] sm:text-xs font-medium text-[#14181F] mt-0.5 tabular-nums">
                {isOpen24Hours ? 'Listed on Maps · Call Ahead' : '+92 332 3751853 Direct'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
