import { ExternalLink, MapPin, MessageSquareQuote, Phone, Star } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import type { ClinicPlaceData, ClinicReview } from '../types/clinic';

interface ReviewsSectionProps {
  place: ClinicPlaceData | null;
  loading: boolean;
  error: string | null;
}

function ReviewMarqueeCard({ review }: { review: ClinicReview }) {
  return (
    <article className="w-[310px] sm:w-[355px] shrink-0 rounded-[20px] bg-[#F8FBFE] border border-[#DCEFF9] p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[0_6px_20px_rgba(0,145,204,0.05)]">
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1 text-[#F24E1E]">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={`w-3.5 h-3.5 ${
                  review.rating && s <= review.rating ? 'fill-[#F24E1E]' : 'text-slate-300'
                }`}
              />
            ))}
          </div>
          {review.relativeTime && (
            <span className="text-[11px] text-slate-500">{review.relativeTime}</span>
          )}
        </div>

        <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-[#374151] line-clamp-4">
          {review.text || 'Verified Google star rating submitted without written comments.'}
        </p>
      </div>

      {/* Required Google Places authorAttribution */}
      <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          {review.authorPhotoUri ? (
            <img
              src={review.authorPhotoUri}
              alt={review.authorName}
              referrerPolicy="no-referrer"
              className="w-7 h-7 rounded-full object-cover shrink-0"
            />
          ) : (
            <div className="w-7 h-7 rounded-full bg-[#D6F1FC] text-[#0095CC] flex items-center justify-center text-xs font-bold shrink-0">
              {review.authorName.charAt(0).toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            {review.authorUri ? (
              <a
                href={review.authorUri}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xs font-bold text-[#14181F] hover:text-[#00B4F1] truncate"
              >
                {review.authorName}
              </a>
            ) : (
              <p className="text-xs font-bold text-[#14181F] truncate">{review.authorName}</p>
            )}
            <p className="text-[10px] text-slate-500">Google Maps Reviewer</p>
          </div>
        </div>

        {review.googleMapsUri && (
          <a
            href={review.googleMapsUri}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open review by ${review.authorName} on Google Maps`}
            className="text-slate-400 hover:text-[#00B4F1] shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}

interface VerifiedListingSlide {
  id: string;
  badge: string;
  title: string;
  body: string;
  footerLabel: string;
  icon: 'star' | 'quote' | 'pin' | 'phone';
}

export function ReviewsSection({ place, loading, error }: ReviewsSectionProps) {
  const reviews = place?.reviews ?? [];
  const rating = place?.rating ?? null;
  const userRatingCount = place?.userRatingCount ?? null;
  const reviewSummary = place?.reviewSummary ?? null;
  const phone = place?.internationalPhoneNumber || CLINIC_INFO.phoneDisplay;
  const address = place?.shortFormattedAddress || CLINIC_INFO.addressLine;

  const readReviewsUrl =
    place?.googleMapsLinks?.reviewsUri ||
    place?.googleMapsUri ||
    CLINIC_INFO.directionsFallbackUrl;
  const writeReviewUrl =
    place?.googleMapsLinks?.writeAReviewUri ||
    place?.googleMapsUri ||
    CLINIC_INFO.directionsFallbackUrl;

  const verifiedFallbackSlides: VerifiedListingSlide[] = [
    {
      id: 'rating-score',
      badge: 'Verified Google Rating',
      title:
        rating !== null
          ? `${rating.toFixed(1)} ★ Average on Google Maps`
          : 'Google Maps Verified Clinic',
      body:
        userRatingCount !== null
          ? `Based on ${userRatingCount} patient ratings submitted directly on Google Maps for Toothscape & Aesthetic Clinic.`
          : 'Official clinic rating synced directly from Google Maps.',
      footerLabel: 'Google Maps Score',
      icon: 'star',
    },
    ...(reviewSummary?.text
      ? [
          {
            id: 'google-summary',
            badge: 'Google Review Summary',
            title: 'Patient Feedback Highlights',
            body: reviewSummary.text,
            footerLabel: reviewSummary.disclosureText || 'Summarized by Google',
            icon: 'quote' as const,
          },
        ]
      : []),
    {
      id: 'star-only-note',
      badge: 'Patient Transparency',
      title: 'Star Ratings Verified · Written Feed Synced',
      body: error
        ? error
        : 'Current Google Maps entries are star-only patient ratings. Any new written patient reviews published on Google appear automatically in this rolling line.',
      footerLabel: 'Live Google Places Feed',
      icon: 'quote',
    },
    {
      id: 'verified-location',
      badge: 'Mirpur Khas Clinic',
      title: address,
      body: `Place ID ${place?.id || 'ChIJM52kWgCtTjkR5NX6B54SAf8'} · Toothscape & Aesthetic Clinic, Mirpur Khas, Sindh.`,
      footerLabel: 'Verified Clinic Address',
      icon: 'pin',
    },
    {
      id: 'verified-desk',
      badge: 'Direct Appointment Desk',
      title: phone,
      body: 'Listed open 24 hours on Google Maps. Call ahead or book online to confirm your dental consultation slot.',
      footerLabel: 'Verified Clinic Contact',
      icon: 'phone',
    },
  ];

  return (
    <section id="reviews" className="py-14 sm:py-16 bg-white overflow-hidden">
      {/* Header Split */}
      <div className="px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-6">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] leading-[1.1] tracking-tight">
            <span className="block font-normal text-[#9CA3AF]">Google</span>
            <span className="block font-bold text-[#14181F]">Patient Reviews</span>
          </h2>
        </div>

        <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-center lg:justify-end gap-4">
          {rating !== null && (
            <div className="inline-flex items-center gap-3 rounded-2xl bg-[#EBF8FE] border border-[#BCE8FB] px-4 py-2.5">
              <span className="text-2xl font-extrabold text-[#14181F] tabular-nums">
                {rating.toFixed(1)}
              </span>
              <div>
                <div
                  className="flex items-center gap-0.5 text-[#F24E1E]"
                  aria-label={`${rating} out of 5 stars`}
                >
                  {[1, 2, 3, 4, 5].map((starNum) => (
                    <Star
                      key={starNum}
                      className={`w-3.5 h-3.5 ${
                        starNum <= Math.round(rating) ? 'fill-[#F24E1E]' : 'text-slate-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-[11px] font-medium text-slate-600 tabular-nums">
                  {userRatingCount !== null ? `${userRatingCount} Google Reviews` : 'Google Rating'}
                </p>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3">
            <a
              href={readReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0095CC] hover:text-[#14181F] transition-colors whitespace-nowrap"
            >
              <span>View on Google</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F4F7] hover:bg-[#E5E7EB] text-[#14181F] px-4 py-2 text-[11px] font-bold transition-colors whitespace-nowrap"
            >
              <span>Write a Review</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Continuous Rolling Reviews Track */}
      <div className="mt-9">
        {loading ? (
          <div className="px-5 sm:px-8 lg:px-14 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="rounded-[20px] bg-[#F8FAFC] border border-slate-100 p-6 animate-pulse h-44"
              />
            ))}
          </div>
        ) : reviews.length > 0 ? (
          <div
            className="relative overflow-hidden py-1"
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
            }}
          >
            <div className="animate-marquee-slow gap-5">
              <div className="flex gap-5 pr-5">
                {reviews.map((rev, idx) => (
                  <ReviewMarqueeCard key={`rev-a-${rev.authorName}-${idx}`} review={rev} />
                ))}
              </div>
              <div className="flex gap-5 pr-5" aria-hidden="true">
                {reviews.map((rev, idx) => (
                  <ReviewMarqueeCard key={`rev-b-${rev.authorName}-${idx}`} review={rev} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div
              className="relative overflow-hidden py-1"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
              }}
            >
              <div className="animate-marquee-slow gap-5">
                {[0, 1].map((dupIdx) => (
                  <div
                    key={dupIdx}
                    className="flex gap-5 pr-5"
                    aria-hidden={dupIdx === 1 ? 'true' : undefined}
                  >
                    {verifiedFallbackSlides.map((slide) => (
                      <article
                        key={`${dupIdx}-${slide.id}`}
                        className="w-[305px] sm:w-[345px] shrink-0 rounded-[20px] bg-[#F8FBFE] border border-[#DCEFF9] p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[0_6px_20px_rgba(0,145,204,0.05)]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0095CC]">
                              {slide.badge}
                            </span>
                            {slide.icon === 'star' && rating !== null && (
                              <div className="flex items-center gap-0.5 text-[#F24E1E]">
                                {[1, 2, 3, 4, 5].map((s) => (
                                  <Star
                                    key={s}
                                    className={`w-3.5 h-3.5 ${
                                      s <= Math.round(rating)
                                        ? 'fill-[#F24E1E]'
                                        : 'text-slate-300'
                                    }`}
                                  />
                                ))}
                              </div>
                            )}
                            {slide.icon === 'quote' && (
                              <MessageSquareQuote
                                className="w-4 h-4 text-[#0095CC]"
                                aria-hidden="true"
                              />
                            )}
                            {slide.icon === 'pin' && (
                              <MapPin className="w-4 h-4 text-[#F24E1E]" aria-hidden="true" />
                            )}
                            {slide.icon === 'phone' && (
                              <Phone className="w-4 h-4 text-[#0095CC]" aria-hidden="true" />
                            )}
                          </div>
                          <h3 className="mt-2.5 text-sm font-bold text-[#14181F]">{slide.title}</h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                            {slide.body}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between text-[11px] text-slate-500">
                          <span>{slide.footerLabel}</span>
                          <a
                            href={readReviewsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={dupIdx === 1 ? -1 : undefined}
                            className="font-semibold text-[#0095CC] hover:underline inline-flex items-center gap-1"
                          >
                            <span>Verify</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
