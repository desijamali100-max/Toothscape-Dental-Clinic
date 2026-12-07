import { useCallback, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useApiLoadingStatus,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import type { ClinicPlaceData } from '../types/clinic';

interface LocationSectionProps {
  place: ClinicPlaceData | null;
}

interface MapCanvasProps {
  center: { lat: number; lng: number };
  clinicName: string;
  address: string;
  phone: string;
  directionsUrl: string;
  viewOnMapsUrl: string;
}

function InteractiveClinicMap({
  center,
  clinicName,
  address,
  phone,
  directionsUrl,
  viewOnMapsUrl,
}: MapCanvasProps) {
  const status = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const handleClose = useCallback(() => setInfoOpen(false), []);

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#EBF8FE]">
        <MapPin className="w-8 h-8 text-[#0095CC] mb-2" aria-hidden="true" />
        <p className="text-sm font-bold text-[#14181F]">{clinicName}</p>
        <p className="text-xs text-slate-600 mt-1">{address}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F24E1E] text-white px-4 py-2 text-xs font-bold"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Get Directions</span>
          </a>
          <a
            href={viewOnMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 text-[#14181F] px-4 py-2 text-xs font-bold"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={center}
      center={center}
      defaultZoom={16}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      <AdvancedMarker
        ref={markerRef}
        position={center}
        onClick={() => setInfoOpen(true)}
        title={clinicName}
      >
        <Pin background="#F24E1E" borderColor="#B9330E" glyphColor="#FFFFFF" />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={handleClose}>
          <div className="p-1 text-left">
            <p className="text-xs font-bold text-[#14181F]">{clinicName}</p>
            <p className="text-[11px] text-slate-600 mt-1">{address}</p>
            <p className="text-[11px] font-semibold text-[#0095CC] mt-1 tabular-nums">{phone}</p>
            <div className="mt-2 flex items-center gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-bold text-[#F24E1E] hover:underline"
              >
                Get Directions ↗
              </a>
              <a
                href={viewOnMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-semibold text-[#0095CC] hover:underline"
              >
                Google Maps ↗
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function LocationSection({ place }: LocationSectionProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const clinicName = place?.displayName || CLINIC_INFO.officialName;
  const address = place?.formattedAddress || CLINIC_INFO.addressLine;
  const phone = place?.internationalPhoneNumber || CLINIC_INFO.phoneDisplay;
  const plusCode = place?.plusCode?.compoundCode || place?.plusCode?.globalCode || CLINIC_INFO.plusCode;

  const center =
    place?.location?.latitude && place?.location?.longitude
      ? { lat: place.location.latitude, lng: place.location.longitude }
      : CLINIC_INFO.fallbackCoordinates;

  const viewOnMapsUrl =
    place?.googleMapsLinks?.placeUri ||
    place?.googleMapsUri ||
    (place?.id
      ? `https://www.google.com/maps/place/?q=place_id:${encodeURIComponent(place.id)}`
      : CLINIC_INFO.directionsFallbackUrl);

  const directionsUrl =
    place?.googleMapsLinks?.directionsUri ||
    (place?.id
      ? `https://www.google.com/maps/dir/?api=1&destination=${center.lat},${center.lng}&destination_place_id=${encodeURIComponent(place.id)}`
      : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
          `${CLINIC_INFO.officialName}, ${CLINIC_INFO.addressLine}`
        )}`);

  const weekdayHours = place?.openingHours?.weekdayDescriptions ?? [];

  return (
    <section id="location" className="px-5 sm:px-8 lg:px-14 py-10 sm:py-14 bg-white">
      {/* Header Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-6">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] leading-[1.1] tracking-tight">
            <span className="block font-normal text-[#9CA3AF]">Clinic</span>
            <span className="block font-bold text-[#14181F]">Location &amp; Directions</span>
          </h2>
        </div>
        <div className="lg:col-span-6 lg:max-w-[440px] lg:ml-auto">
          <p className="text-xs sm:text-[13px] leading-relaxed text-[#4B5563]">
            Visit Toothscape &amp; Aesthetic Clinic in Mirpur Khas. Use the interactive map below
            for verified directions, contact information, and clinic hours.
          </p>
        </div>
      </div>

      {/* Map + Details Card Grid */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Google Map Container (Explicit height required) */}
        <div className="lg:col-span-8 h-[360px] sm:h-[420px] rounded-[24px] overflow-hidden border border-[#DCEFF9] bg-[#EBF8FE]">
          {apiKey ? (
            <APIProvider apiKey={apiKey} libraries={['marker']} language="en" region="PK">
              <InteractiveClinicMap
                center={center}
                clinicName={clinicName}
                address={address}
                phone={phone}
                directionsUrl={directionsUrl}
                viewOnMapsUrl={viewOnMapsUrl}
              />
            </APIProvider>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
              <MapPin className="w-8 h-8 text-[#0095CC] mb-2" aria-hidden="true" />
              <p className="text-sm font-bold text-[#14181F]">{clinicName}</p>
              <p className="text-xs text-slate-600 mt-1">{address}</p>
            </div>
          )}
        </div>

        {/* Clinic Verified Address & Actions Panel */}
        <div className="lg:col-span-4 rounded-[24px] bg-[#EBF8FE] border border-[#CFEBF9] p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0095CC]">
                Verified Google Listing
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#14181F]">{clinicName}</h3>
              {place?.id && (
                <p className="mt-0.5 text-[11px] text-slate-500 truncate">Place ID: {place.id}</p>
              )}
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#F24E1E] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold text-[#14181F]">Address</p>
                <p className="text-xs text-[#4B5563] mt-0.5 leading-relaxed">{address}</p>
                <p className="text-[11px] text-[#0095CC] font-medium mt-0.5">
                  Plus Code: {plusCode}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#F24E1E] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold text-[#14181F]">Contact Number</p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="text-xs font-semibold text-[#0095CC] hover:underline mt-0.5 inline-block tabular-nums"
                >
                  {phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#F24E1E] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="w-full">
                <p className="text-xs font-bold text-[#14181F]">Opening Hours</p>
                {weekdayHours.length > 0 ? (
                  <>
                    <ul className="mt-1 space-y-0.5 text-[11px] text-[#4B5563] tabular-nums">
                      {weekdayHours.slice(0, 7).map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    <p className="mt-1.5 text-[10px] text-slate-500 leading-snug">
                      Hours reflect the Google Maps listing. Please call {phone} ahead to confirm
                      daily dentist slot availability.
                    </p>
                  </>
                ) : (
                  <p className="text-xs text-[#4B5563] mt-0.5 leading-relaxed">
                    Call {phone} to confirm daily dentist consultation hours and evening slots.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F24E1E] hover:bg-[#D94115] text-white px-5 py-3 text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
              <span>GET DIRECTIONS</span>
            </a>

            <a
              href={viewOnMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-50 border border-[#BCE8FB] text-[#14181F] px-5 py-2.5 text-xs font-bold transition-colors"
            >
              <span>View on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
