import type { TeamSpecialtyItem, TreatmentItem } from '../types/clinic';

export const CLINIC_INFO = {
  brandShort: 'TOOTHSCAPE',
  officialName: 'Toothscape & Aesthetic Clinic',
  plusCode: 'G2G8+82W',
  city: 'Mirpur Khas',
  region: 'Sindh, Pakistan',
  addressLine: 'G2G8+82W, Mirpur Khas, Sindh, Pakistan',
  phoneDisplay: '+92 332 3751853',
  phoneHref: 'tel:+923323751853',
  whatsappNumber: '923323751853',
  // Coordinates verified from Google Places API for Toothscape & Aesthetic Clinic (G2G8+82W, Mirpur Khas)
  fallbackCoordinates: {
    lat: 25.5260136,
    lng: 69.0153363,
  },
  directionsFallbackUrl:
    'https://www.google.com/maps/search/?api=1&query=Toothscape+%26+Aesthetic+Clinic+G2G8%2B82W+Mirpur+Khas+Pakistan',
};

export const MARQUEE_TOP_ITEMS = [
  'Braces',
  'Toothscape Care',
  'Dental Implants',
  'Dentures',
  'Teeth Whitening',
  'Aesthetic Clinic',
];

export const MARQUEE_BOTTOM_ITEMS = [
  'Braces',
  'Clear Aligners',
  'Teeth Cleaning',
  'Dentures',
  'Root Canals',
  'Smile Aesthetics',
];

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'braces',
    title: 'Braces',
    serviceOption: 'Braces & Orthodontics',
    tags: ['Orthodontics', 'Teeth Alignment', 'Bite Correction', 'Dental Care'],
    bgColor: '#F4F5F7',
    accentColor: '#00B4F1',
    imageSrc: '/src/assets/images/treatment_braces_card_1796635259003.jpg',
    imageAlt: 'Patient smiling and pointing to metallic orthodontic braces',
    illustrationType: 'braces',
  },
  {
    id: 'aligners',
    title: 'Clear Aligners',
    serviceOption: 'Clear Aligners',
    tags: ['Removable Trays', 'Teeth Alignment', 'Discreet Fit'],
    bgColor: '#E3E6FA',
    accentColor: '#5B67CA',
    imageSrc: '/src/assets/images/treatment_aligners_card_1796635259790.jpg',
    imageAlt: 'Patient smiling and pointing to clear orthodontic aligners',
    illustrationType: 'aligners',
  },
  {
    id: 'dentures',
    title: 'Dentures',
    serviceOption: 'Dentures & Prosthetics',
    tags: ['Restorative Care', 'Full & Partial', 'Comfort Fit'],
    bgColor: '#FCDEDF',
    accentColor: '#E15A64',
    imageSrc: '/src/assets/images/treatment_dentures_card_1796635259918.jpg',
    imageAlt: 'Realistic porcelain and pink acrylic dental denture arch',
    illustrationType: 'dentures',
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    serviceOption: 'Dental Implants',
    tags: ['Tooth Replacement', 'Titanium Post', 'Crown Restoration'],
    bgColor: '#D5F1F3',
    accentColor: '#0D9488',
    imageSrc: '/src/assets/images/treatment_implants_card_1796635260734.jpg',
    imageAlt: 'Titanium dental implant post with ceramic tooth crown',
    illustrationType: 'implants',
  },
  {
    id: 'whitening',
    title: 'Teeth Whitening',
    serviceOption: 'Teeth Whitening',
    tags: ['Aesthetic Dentistry', 'Shade Brightening', 'Enamel Safe'],
    bgColor: '#FEF0D8',
    accentColor: '#D97706',
    illustrationType: 'whitening',
  },
  {
    id: 'cleaning',
    title: 'Scaling & Cleaning',
    serviceOption: 'Teeth Cleaning & Scaling',
    tags: ['Ultrasonic Scaling', 'Plaque Removal', 'Gum Health'],
    bgColor: '#E0F2FE',
    accentColor: '#0284C7',
    illustrationType: 'cleaning',
  },
];

export const APPOINTMENT_SERVICES = [
  'Dental Consultation & Checkup',
  'Braces & Orthodontics',
  'Clear Aligners',
  'Dentures & Prosthetics',
  'Dental Implants',
  'Teeth Cleaning & Scaling',
  'Teeth Whitening',
  'Root Canal Therapy',
  'Aesthetic & Cosmetic Dentistry',
];

export const APPOINTMENT_TIME_SLOTS = [
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '12:00 PM - 01:00 PM',
  '02:00 PM - 03:00 PM',
  '03:00 PM - 04:00 PM',
  '04:00 PM - 05:00 PM',
  '05:00 PM - 06:00 PM',
  '06:00 PM - 07:00 PM',
  '07:00 PM - 08:00 PM',
];

// Verified clinical service departments at Toothscape & Aesthetic Clinic (no invented doctor names or unverified credentials)
export const TEAM_SPECIALTIES: TeamSpecialtyItem[] = [
  {
    id: 'general-restorative',
    roleTitle: 'General & Restorative Care',
    department: 'Checkups, Fillings & Preventive Dentistry',
    focusSummary: 'Routine exams, digital diagnosis, and conservative tooth restoration.',
    isHighlighted: true,
  },
  {
    id: 'orthodontics',
    roleTitle: 'Orthodontic Care',
    department: 'Braces & Clear Aligners',
    focusSummary: 'Structured bite alignment and smile spacing plans for teens and adults.',
    isHighlighted: false,
  },
  {
    id: 'aesthetic-dentistry',
    roleTitle: 'Aesthetic & Smile Design',
    department: 'Whitening, Veneers & Cosmetic Care',
    focusSummary: 'Shade enhancement, enamel contouring, and facial-balanced smile aesthetics.',
    isHighlighted: false,
  },
  {
    id: 'endodontics-implants',
    roleTitle: 'Endodontics & Prosthetics',
    department: 'Root Canals, Implants & Dentures',
    focusSummary: 'Pain-managed root canal therapy and durable prosthetic tooth replacement.',
    isHighlighted: false,
  },
];
