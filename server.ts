import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ALLOWED_SERVICES = new Set([
  'Dental Consultation & Checkup',
  'Braces & Orthodontics',
  'Clear Aligners',
  'Dentures & Prosthetics',
  'Dental Implants',
  'Teeth Cleaning & Scaling',
  'Teeth Whitening',
  'Root Canal Therapy',
  'Aesthetic & Cosmetic Dentistry',
]);

const ALLOWED_TIME_SLOTS = new Set([
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '12:00 PM - 01:00 PM',
  '02:00 PM - 03:00 PM',
  '03:00 PM - 04:00 PM',
  '04:00 PM - 05:00 PM',
  '05:00 PM - 06:00 PM',
  '06:00 PM - 07:00 PM',
  '07:00 PM - 08:00 PM',
]);

interface CachedPlacePayload {
  fetchedAt: number;
  data: unknown;
}

let cachedPlace: CachedPlacePayload | null = null;
const PLACE_CACHE_TTL_MS = 1000 * 60 * 5; // 5 minutes (photo resource names are short-lived)

function getMapsApiKey(): string | undefined {
  return process.env.VITE_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_MAPS_API_KEY;
}

function isValidPakistanPhone(phone: string): boolean {
  const normalized = phone.replace(/[\s()-]/g, '');
  return /^(?:\+92|0092|0)?(?:3\d{9}|2\d{8,9})$/.test(normalized);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidPhotoResourceName(name: string): boolean {
  return /^places\/[A-Za-z0-9_-]+\/photos\/[A-Za-z0-9_-]+$/.test(name);
}

async function saveAppointmentRecord(record: Record<string, unknown>): Promise<void> {
  const dataDir = path.resolve(process.cwd(), 'data');
  await fs.mkdir(dataDir, { recursive: true });
  const filePath = path.resolve(dataDir, 'appointments.json');
  if (!filePath.startsWith(dataDir + path.sep)) {
    throw new Error('Invalid storage path');
  }

  let existing: Record<string, unknown>[] = [];
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }

  existing.push(record);
  await fs.writeFile(filePath, JSON.stringify(existing, null, 2), 'utf8');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Fetch verified Google Places API (New) listing for Toothscape & Aesthetic Clinic
  app.get('/api/clinic-place', async (req, res) => {
    const apiKey = getMapsApiKey();
    if (!apiKey) {
      res.status(200).json({
        status: 'unconfigured',
        place: null,
        message: 'Google Maps API key is not configured on the server.',
      });
      return;
    }

    const forceRefresh = req.query.refresh === '1';
    if (!forceRefresh && cachedPlace && Date.now() - cachedPlace.fetchedAt < PLACE_CACHE_TTL_MS) {
      res.json(cachedPlace.data);
      return;
    }

    try {
      const fieldMask = [
        'places.id',
        'places.displayName',
        'places.formattedAddress',
        'places.shortFormattedAddress',
        'places.plusCode',
        'places.location',
        'places.rating',
        'places.userRatingCount',
        'places.nationalPhoneNumber',
        'places.internationalPhoneNumber',
        'places.regularOpeningHours',
        'places.currentOpeningHours',
        'places.googleMapsUri',
        'places.googleMapsLinks',
        'places.websiteUri',
        'places.businessStatus',
        'places.reviews',
        'places.photos',
      ].join(',');

      const response = await fetch('https://places.googleapis.com/v1/places:searchText', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': apiKey,
          'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio',
          'X-Goog-FieldMask': fieldMask,
        },
        body: JSON.stringify({
          textQuery: 'Toothscape & Aesthetic Clinic Mirpur Khas',
          regionCode: 'PK',
          languageCode: 'en',
          pageSize: 5,
          locationBias: {
            circle: {
              center: { latitude: 25.5258, longitude: 69.0151 },
              radius: 15000.0,
            },
          },
        }),
      });

      if (!response.ok) {
        const errText = await response.text();
        const isQuota =
          response.status === 429 ||
          response.status === 403 ||
          errText.includes('RESOURCE_EXHAUSTED') ||
          errText.includes('OVER_QUERY_LIMIT');

        res.status(isQuota ? 429 : 502).json({
          status: 'error',
          quotaExceeded: isQuota,
          place: null,
          message: isQuota
            ? 'Google Maps Platform quota reached.'
            : 'Unable to fetch clinic listing from Google Places.',
        });
        return;
      }

      const payload = (await response.json()) as {
        places?: Array<{
          id?: string;
          displayName?: { text?: string; languageCode?: string };
          formattedAddress?: string;
          shortFormattedAddress?: string;
          plusCode?: { globalCode?: string; compoundCode?: string };
          location?: { latitude?: number; longitude?: number };
          rating?: number;
          userRatingCount?: number;
          nationalPhoneNumber?: string;
          internationalPhoneNumber?: string;
          regularOpeningHours?: {
            openNow?: boolean;
            weekdayDescriptions?: string[];
          };
          currentOpeningHours?: {
            openNow?: boolean;
            weekdayDescriptions?: string[];
          };
          googleMapsUri?: string;
          googleMapsLinks?: {
            directionsUri?: string;
            placeUri?: string;
            writeAReviewUri?: string;
            reviewsUri?: string;
            photosUri?: string;
          };
          websiteUri?: string;
          businessStatus?: string;
          reviews?: Array<{
            name?: string;
            relativePublishTimeDescription?: string;
            rating?: number;
            text?: { text?: string; languageCode?: string };
            originalText?: { text?: string; languageCode?: string };
            authorAttribution?: {
              displayName?: string;
              uri?: string;
              photoUri?: string;
            };
            publishTime?: string;
            googleMapsUri?: string;
          }>;
          photos?: Array<{
            name?: string;
            widthPx?: number;
            heightPx?: number;
            authorAttributions?: Array<{
              displayName?: string;
              uri?: string;
              photoUri?: string;
            }>;
          }>;
        }>;
      };

      const candidates = payload.places ?? [];
      const matchedPlace =
        candidates.find((p) => {
          const title = (p.displayName?.text ?? '').toLowerCase();
          return title.includes('toothscape');
        }) ?? null;

      if (!matchedPlace) {
        const notFoundResult = {
          status: 'not_found',
          place: null,
          message: 'Verified Toothscape listing was not matched in Places search.',
        };
        res.json(notFoundResult);
        return;
      }

      interface PlaceDetailsPayload {
        plusCode?: { globalCode?: string; compoundCode?: string };
        editorialSummary?: { text?: string };
        reviewSummary?: {
          text?: { text?: string };
          disclosureText?: { text?: string };
        };
        regularOpeningHours?: { openNow?: boolean; weekdayDescriptions?: string[] };
        currentOpeningHours?: { openNow?: boolean; weekdayDescriptions?: string[] };
        reviews?: NonNullable<typeof matchedPlace.reviews>;
        photos?: NonNullable<typeof matchedPlace.photos>;
      }

      let detailsPlace: PlaceDetailsPayload | null = null;

      if (matchedPlace.id) {
        try {
          const detailsFieldMask = [
            'id',
            'plusCode',
            'reviews',
            'photos',
            'editorialSummary',
            'reviewSummary',
            'regularOpeningHours',
            'currentOpeningHours',
          ].join(',');
          const detailsRes = await fetch(
            `https://places.googleapis.com/v1/places/${encodeURIComponent(matchedPlace.id)}?languageCode=en`,
            {
              method: 'GET',
              headers: {
                'X-Goog-Api-Key': apiKey,
                'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio',
                'X-Goog-FieldMask': detailsFieldMask,
              },
            }
          );
          if (detailsRes.ok) {
            detailsPlace = (await detailsRes.json()) as PlaceDetailsPayload;
          }
        } catch {
          // Keep searchText payload if Place Details follow-up fails transiently
        }
      }

      const rawPhotos =
        detailsPlace?.photos && detailsPlace.photos.length > 0
          ? detailsPlace.photos
          : (matchedPlace.photos ?? []);

      const rawReviews =
        detailsPlace?.reviews && detailsPlace.reviews.length > 0
          ? detailsPlace.reviews
          : (matchedPlace.reviews ?? []);

      const sanitizedPhotos = rawPhotos
        .filter((photo) => photo.name && isValidPhotoResourceName(photo.name))
        .slice(0, 8)
        .map((photo) => ({
          proxyUrl: `/api/clinic-photo?name=${encodeURIComponent(photo.name!)}&w=900`,
          widthPx: photo.widthPx ?? null,
          heightPx: photo.heightPx ?? null,
          authorAttributions: (photo.authorAttributions ?? []).map((attr) => ({
            displayName: attr.displayName ?? 'Google Maps Contributor',
            uri: attr.uri
              ? attr.uri.startsWith('//')
                ? `https:${attr.uri}`
                : attr.uri
              : null,
          })),
        }));

      const sanitizedReviews = rawReviews.map((rev) => ({
        authorName: rev.authorAttribution?.displayName ?? 'Google Reviewer',
        authorUri: rev.authorAttribution?.uri ?? null,
        authorPhotoUri: rev.authorAttribution?.photoUri ?? null,
        rating: rev.rating ?? null,
        relativeTime: rev.relativePublishTimeDescription ?? null,
        publishTime: rev.publishTime ?? null,
        text: rev.text?.text ?? rev.originalText?.text ?? '',
        googleMapsUri: rev.googleMapsUri ?? null,
      }));

      const resolvedPlusCode = detailsPlace?.plusCode ?? matchedPlace.plusCode ?? {
        compoundCode: 'G2G8+82W, Mirpur Khas, Pakistan',
      };

      const resolvedOpeningHours =
        detailsPlace?.currentOpeningHours ??
        detailsPlace?.regularOpeningHours ??
        matchedPlace.currentOpeningHours ??
        matchedPlace.regularOpeningHours ??
        null;

      const resultData = {
        status: 'ok',
        place: {
          id: matchedPlace.id ?? null,
          displayName: matchedPlace.displayName?.text ?? 'Toothscape & Aesthetic Clinic',
          formattedAddress:
            matchedPlace.formattedAddress ?? 'G2G8+82W, Mirpur Khas, Sindh, Pakistan',
          shortFormattedAddress: matchedPlace.shortFormattedAddress ?? 'G2G8+82W, Mirpur Khas',
          plusCode: resolvedPlusCode,
          location: matchedPlace.location ?? null,
          rating: typeof matchedPlace.rating === 'number' ? matchedPlace.rating : null,
          userRatingCount:
            typeof matchedPlace.userRatingCount === 'number'
              ? matchedPlace.userRatingCount
              : null,
          nationalPhoneNumber: matchedPlace.nationalPhoneNumber ?? null,
          internationalPhoneNumber: matchedPlace.internationalPhoneNumber ?? '+92 332 3751853',
          openingHours: resolvedOpeningHours,
          googleMapsUri: matchedPlace.googleMapsUri ?? null,
          googleMapsLinks: matchedPlace.googleMapsLinks ?? null,
          websiteUri: matchedPlace.websiteUri ?? null,
          businessStatus: matchedPlace.businessStatus ?? null,
          editorialSummary: detailsPlace?.editorialSummary?.text ?? null,
          reviewSummary: detailsPlace?.reviewSummary?.text?.text
            ? {
                text: detailsPlace.reviewSummary.text.text,
                disclosureText: detailsPlace.reviewSummary.disclosureText?.text ?? null,
              }
            : null,
          reviews: sanitizedReviews,
          photos: sanitizedPhotos,
        },
      };

      cachedPlace = {
        fetchedAt: Date.now(),
        data: resultData,
      };

      res.json(resultData);
    } catch (err) {
      console.error('Places API lookup error:', err);
      res.status(502).json({
        status: 'error',
        place: null,
        message: 'Failed to reach Google Places API.',
      });
    }
  });

  // Proxy Place Photos (New) cleanly without exposing the API key in img src URLs
  app.get('/api/clinic-photo', async (req, res) => {
    const apiKey = getMapsApiKey();
    if (!apiKey) {
      res.status(404).send('Maps API key unavailable');
      return;
    }

    const name = typeof req.query.name === 'string' ? req.query.name : '';
    if (!isValidPhotoResourceName(name)) {
      res.status(400).send('Invalid photo resource name');
      return;
    }

    const rawWidth = Number(req.query.w) || 800;
    const width = Math.min(Math.max(Math.round(rawWidth), 120), 1200);

    try {
      const mediaUrl = `https://places.googleapis.com/v1/${name}/media?maxWidthPx=${width}`;
      const photoRes = await fetch(mediaUrl, {
        method: 'GET',
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio',
        },
      });

      if (!photoRes.ok) {
        res.status(photoRes.status).send('Photo unavailable');
        return;
      }

      const contentType = photoRes.headers.get('content-type') || 'image/jpeg';
      const arrayBuf = await photoRes.arrayBuffer();
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=300');
      res.send(Buffer.from(arrayBuf));
    } catch {
      res.status(502).send('Photo proxy error');
    }
  });

  // Appointment Booking Submission Endpoint
  app.post('/api/appointments', async (req, res) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const whatsapp = typeof body.whatsapp === 'string' ? body.whatsapp.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const service = typeof body.service === 'string' ? body.service.trim() : '';
    const preferredDate =
      typeof body.preferredDate === 'string' ? body.preferredDate.trim() : '';
    const preferredTime =
      typeof body.preferredTime === 'string' ? body.preferredTime.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    const fieldErrors: Record<string, string> = {};

    if (name.length < 2 || name.length > 100) {
      fieldErrors.name = 'Please enter your full name (2–100 characters).';
    }
    if (!isValidPakistanPhone(phone)) {
      fieldErrors.phone =
        'Enter a valid Pakistan contact number (e.g., 0332 3751853 or +92 332 3751853).';
    }
    if (whatsapp && !isValidPakistanPhone(whatsapp)) {
      fieldErrors.whatsapp =
        'Enter a valid Pakistan WhatsApp number (e.g., 03XX XXXXXXX or +92 3XX XXXXXXX).';
    }
    if (email && !isValidEmail(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (!ALLOWED_SERVICES.has(service)) {
      fieldErrors.service = 'Please select a dental service from the list.';
    }

    // Date validation: today or up to 90 days ahead
    if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
      fieldErrors.preferredDate = 'Please select a preferred appointment date.';
    } else {
      const todayStr = new Date().toISOString().slice(0, 10);
      const maxDate = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 10);
      if (preferredDate < todayStr) {
        fieldErrors.preferredDate = 'Appointment date cannot be in the past.';
      } else if (preferredDate > maxDate) {
        fieldErrors.preferredDate = 'Please choose a date within the next 90 days.';
      }
    }

    if (!ALLOWED_TIME_SLOTS.has(preferredTime)) {
      fieldErrors.preferredTime = 'Please select a valid clinic time slot.';
    }
    if (message.length > 500) {
      fieldErrors.message = 'Additional notes must be 500 characters or fewer.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        message: 'Please correct the highlighted appointment details.',
        fieldErrors,
      });
      return;
    }

    const referenceId = `TS-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const record = {
      referenceId,
      clinic: 'Toothscape & Aesthetic Clinic, Mirpur Khas',
      name,
      phone,
      whatsapp: whatsapp || phone,
      email: email || null,
      service,
      preferredDate,
      preferredTime,
      message: message || null,
      createdAt: new Date().toISOString(),
    };

    try {
      await saveAppointmentRecord(record);

      let webhookDispatched = false;
      const webhookUrl = process.env.BOOKING_WEBHOOK_URL;
      if (webhookUrl) {
        try {
          const parsedUrl = new URL(webhookUrl);
          if (parsedUrl.protocol === 'https:') {
            const whRes = await fetch(parsedUrl.toString(), {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(record),
            });
            webhookDispatched = whRes.ok;
          }
        } catch {
          webhookDispatched = false;
        }
      }

      res.status(201).json({
        ok: true,
        referenceId,
        webhookDispatched,
        clinicPhone: '+92 332 3751853',
        message: webhookDispatched
          ? 'Your appointment request has been submitted and forwarded to the clinic desk.'
          : 'Your appointment request has been saved with a clinic reference ID. Automated clinic SMS/WhatsApp dispatch requires an external clinic webhook; please tap Confirm via WhatsApp or call +92 332 3751853 to lock your slot immediately.',
        booking: {
          referenceId,
          service,
          preferredDate,
          preferredTime,
        },
      });
    } catch (err) {
      console.error('Failed to persist appointment:', err);
      res.status(500).json({
        ok: false,
        message: 'Unable to save appointment request. Please call +92 332 3751853 directly.',
      });
    }
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Toothscape & Aesthetic Clinic server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup failure:', err);
  process.exit(1);
});
