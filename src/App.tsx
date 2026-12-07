import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { AboutSection } from './components/AboutSection';
import { AppointmentSection } from './components/AppointmentSection';
import { ConsultationBanner } from './components/ConsultationBanner';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { ReviewsSection } from './components/ReviewsSection';
import { TeamSection } from './components/TeamSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import {
  APPOINTMENT_SERVICES,
  MARQUEE_BOTTOM_ITEMS,
  MARQUEE_TOP_ITEMS,
} from './data/clinicData';
import type { ClinicPlaceData, ClinicPlaceResponse } from './types/clinic';

export default function App() {
  const [place, setPlace] = useState<ClinicPlaceData | null>(null);
  const [placeLoading, setPlaceLoading] = useState(true);
  const [placeError, setPlaceError] = useState<string | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [selectedService, setSelectedService] = useState<string>(APPOINTMENT_SERVICES[0]);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadClinicListing() {
      try {
        setPlaceLoading(true);
        const res = await fetch('/api/clinic-place', { signal: controller.signal });
        const payload = (await res.json()) as ClinicPlaceResponse;

        if (res.status === 429 || payload.quotaExceeded) {
          setQuotaExceeded(true);
          setPlaceError(payload.message ?? 'Google Maps Platform quota reached.');
          return;
        }

        if (payload.status === 'ok' && payload.place) {
          setPlace(payload.place);
          setPlaceError(null);
        } else if (payload.message) {
          setPlaceError(payload.message);
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setPlaceError('Unable to load live Google Places details right now.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setPlaceLoading(false);
        }
      }
    }

    void loadClinicListing();
    return () => controller.abort();
  }, []);

  const scrollToSection = useCallback((selector: string) => {
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -12 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const scrollToAppointment = useCallback(() => {
    scrollToSection('#appointment');
  }, [scrollToSection]);

  const handleSelectTreatment = useCallback(
    (serviceName: string) => {
      setSelectedService(serviceName);
      scrollToAppointment();
    },
    [scrollToAppointment]
  );

  return (
    <div className="min-h-screen bg-[#BAE7FA]">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <div className="p-2 sm:p-4 lg:p-6">
        <div className="max-w-[1280px] mx-auto bg-white rounded-[28px] shadow-[0_24px_60px_rgba(0,120,185,0.12)] overflow-x-clip">
          <Header onBookClick={scrollToAppointment} onNavigate={scrollToSection} />

          <main>
            <HeroSection
              place={place}
              placeLoading={placeLoading}
              onBookClick={scrollToAppointment}
            />

            <MarqueeStrip items={MARQUEE_TOP_ITEMS} variant="cyan" />

            <AboutSection
              photos={place?.photos ?? []}
              photosUri={place?.googleMapsLinks?.photosUri}
            />

            <TreatmentsSection onSelectTreatment={handleSelectTreatment} />

            <ConsultationBanner onBookClick={scrollToAppointment} />

            <TeamSection />

            <MarqueeStrip items={MARQUEE_BOTTOM_ITEMS} variant="grey" />

            <ReviewsSection place={place} loading={placeLoading} error={placeError} />

            <AppointmentSection selectedService={selectedService} />

            <LocationSection place={place} />
          </main>

          <Footer
            place={place}
            onSelectTreatment={handleSelectTreatment}
            onNavigate={scrollToSection}
          />
        </div>
      </div>
    </div>
  );
}
