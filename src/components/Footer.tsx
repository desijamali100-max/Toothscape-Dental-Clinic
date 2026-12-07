import { ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { APPOINTMENT_SERVICES, CLINIC_INFO } from '../data/clinicData';
import type { ClinicPlaceData } from '../types/clinic';

interface FooterProps {
  place: ClinicPlaceData | null;
  onSelectTreatment: (serviceName: string) => void;
  onNavigate?: (selector: string) => void;
}

export function Footer({ place, onSelectTreatment, onNavigate }: FooterProps) {
  const viewOnMapsUrl =
    place?.googleMapsLinks?.placeUri ||
    place?.googleMapsUri ||
    CLINIC_INFO.directionsFallbackUrl;

  const address = place?.formattedAddress || CLINIC_INFO.addressLine;
  const phone = place?.internationalPhoneNumber || CLINIC_INFO.phoneDisplay;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <footer className="px-4 sm:px-6 lg:px-8 pt-2 pb-6 bg-white rounded-b-[28px]">
      {/* Giant Condensed Uppercase Brand Typography shifted slightly upward above the footer panel */}
      <div className="overflow-hidden select-none -mt-2 sm:-mt-4 mb-4 sm:mb-6">
        <p
          className="font-display uppercase text-center leading-[0.86] tracking-[0.01em] text-[#35C0F3] text-[clamp(1.65rem,5.9vw,5.45rem)] whitespace-nowrap"
          aria-hidden="true"
        >
          TOOTHSCAPE &amp; AESTHETIC CLINIC
        </p>
      </div>

      {/* Light-Blue Rounded Footer Panel */}
      <div
        className="rounded-[24px] px-7 sm:px-10 lg:px-12 py-10 sm:py-12"
        style={{
          background: 'linear-gradient(110deg, #EFF9FE 0%, #D4EFFC 55%, #BCE8FB 100%)',
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left Business Info Column */}
          <div className="md:col-span-5 space-y-4">
            <span className="text-lg font-extrabold tracking-tight text-[#00B4F1]">
              TOOTH<span className="text-[#14181F] font-semibold">SCAPE</span>
            </span>

            <div className="text-xs leading-relaxed text-[#374151] max-w-xs space-y-2">
              <p className="font-bold text-[#14181F]">{CLINIC_INFO.officialName}</p>
              <p>{address}</p>
              <p>
                Call us{' '}
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="font-bold text-[#14181F] hover:text-[#0095CC] tabular-nums"
                >
                  {phone}
                </a>
              </p>
              <p className="text-[11px] text-slate-600">
                Mirpur Khas, Sindh, Pakistan · Plus Code {CLINIC_INFO.plusCode}
              </p>
            </div>
          </div>

          {/* Middle Available Treatments Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold text-[#14181F] mb-3">Available Treatments</h3>
            <ul className="space-y-2 text-xs text-[#4B5563]">
              {APPOINTMENT_SERVICES.slice(1, 8).map((srv) => (
                <li key={srv}>
                  <button
                    type="button"
                    onClick={() => onSelectTreatment(srv)}
                    className="hover:text-[#0095CC] transition-colors text-left cursor-pointer"
                  >
                    {srv}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Other Links Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold text-[#14181F] mb-3">Other</h3>
            <ul className="space-y-2 text-xs text-[#4B5563]">
              <li>
                <a
                  href="#home"
                  onClick={(e) => handleLinkClick(e, '#home')}
                  className="hover:text-[#0095CC] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleLinkClick(e, '#about')}
                  className="hover:text-[#0095CC] transition-colors"
                >
                  About Clinic
                </a>
              </li>
              <li>
                <a
                  href="#treatments"
                  onClick={(e) => handleLinkClick(e, '#treatments')}
                  className="hover:text-[#0095CC] transition-colors"
                >
                  Our Treatments
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  onClick={(e) => handleLinkClick(e, '#reviews')}
                  className="hover:text-[#0095CC] transition-colors"
                >
                  Patient Reviews
                </a>
              </li>
              <li>
                <a
                  href="#location"
                  onClick={(e) => handleLinkClick(e, '#location')}
                  className="hover:text-[#0095CC] transition-colors"
                >
                  Clinic Location
                </a>
              </li>
              <li>
                <a
                  href="#appointment"
                  onClick={(e) => handleLinkClick(e, '#appointment')}
                  className="hover:text-[#0095CC] transition-colors"
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Direct Actions Bar */}
        <div className="mt-10 pt-6 border-t border-[#A5DDF7]/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[11px] text-[#4B5563]">
            © {new Date().getFullYear()} {CLINIC_INFO.officialName}, Mirpur Khas. All Rights
            Reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold text-[#14181F]">
            <a
              href={viewOnMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#0095CC] transition-colors"
            >
              <span>Google Maps</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-1 hover:text-[#0095CC] transition-colors"
            >
              <Phone className="w-3 h-3" aria-hidden="true" />
              <span>Call Clinic</span>
            </a>
            <a
              href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#0095CC] transition-colors"
            >
              <MessageCircle className="w-3 h-3" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
