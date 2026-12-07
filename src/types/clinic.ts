export interface PlaceAuthorAttribution {
  displayName: string;
  uri: string | null;
}

export interface ClinicPhoto {
  proxyUrl: string;
  widthPx: number | null;
  heightPx: number | null;
  authorAttributions: PlaceAuthorAttribution[];
}

export interface ClinicReview {
  authorName: string;
  authorUri: string | null;
  authorPhotoUri: string | null;
  rating: number | null;
  relativeTime: string | null;
  publishTime: string | null;
  text: string;
  googleMapsUri: string | null;
}

export interface ClinicPlaceData {
  id: string | null;
  displayName: string;
  formattedAddress: string;
  shortFormattedAddress: string;
  plusCode: {
    globalCode?: string;
    compoundCode?: string;
  } | null;
  location: {
    latitude?: number;
    longitude?: number;
  } | null;
  rating: number | null;
  userRatingCount: number | null;
  nationalPhoneNumber: string | null;
  internationalPhoneNumber: string | null;
  openingHours: {
    openNow?: boolean;
    weekdayDescriptions?: string[];
  } | null;
  googleMapsUri: string | null;
  googleMapsLinks: {
    directionsUri?: string;
    placeUri?: string;
    writeAReviewUri?: string;
    reviewsUri?: string;
    photosUri?: string;
  } | null;
  websiteUri: string | null;
  businessStatus: string | null;
  editorialSummary?: string | null;
  reviewSummary?: {
    text: string;
    disclosureText: string | null;
  } | null;
  reviews: ClinicReview[];
  photos: ClinicPhoto[];
}

export interface ClinicPlaceResponse {
  status: 'ok' | 'not_found' | 'unconfigured' | 'error';
  quotaExceeded?: boolean;
  place: ClinicPlaceData | null;
  message?: string;
}

export interface TreatmentItem {
  id: string;
  title: string;
  serviceOption: string;
  tags: string[];
  bgColor: string;
  accentColor: string;
  imageSrc?: string;
  imageAlt?: string;
  illustrationType:
    | 'braces'
    | 'aligners'
    | 'dentures'
    | 'implants'
    | 'whitening'
    | 'cleaning';
}

export interface TeamSpecialtyItem {
  id: string;
  roleTitle: string;
  department: string;
  focusSummary: string;
  isHighlighted: boolean;
}
