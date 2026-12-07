import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Loader2,
  MessageCircle,
} from 'lucide-react';
import { APPOINTMENT_SERVICES, APPOINTMENT_TIME_SLOTS, CLINIC_INFO } from '../data/clinicData';
import { MonochromeInstruments } from './DentalArtwork';

interface AppointmentSectionProps {
  selectedService: string;
}

interface BookingResponse {
  ok: boolean;
  referenceId?: string;
  webhookDispatched?: boolean;
  clinicPhone?: string;
  message: string;
  fieldErrors?: Record<string, string>;
}

function isValidPakistanPhoneClient(phone: string): boolean {
  const normalized = phone.replace(/[\s()-]/g, '');
  return /^(?:\+92|0092|0)?(?:3\d{9}|2\d{8,9})$/.test(normalized);
}

export function AppointmentSection({ selectedService }: AppointmentSectionProps) {
  const todayIso = new Date().toISOString().slice(0, 10);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [sameAsPhone, setSameAsPhone] = useState(false);
  const [service, setService] = useState(selectedService || APPOINTMENT_SERVICES[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingResponse | null>(null);
  const [instrumentsImgFailed, setInstrumentsImgFailed] = useState(false);

  useEffect(() => {
    if (selectedService && APPOINTMENT_SERVICES.includes(selectedService)) {
      setService(selectedService);
    }
  }, [selectedService]);

  useEffect(() => {
    if (sameAsPhone) {
      setWhatsapp(phone);
    }
  }, [sameAsPhone, phone]);

  const validateClient = (): Record<string, string> => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter patient full name.';
    }
    if (!isValidPakistanPhoneClient(phone.trim())) {
      nextErrors.phone = 'Enter a valid Pakistan mobile/landline (e.g. 0332 3751853).';
    }
    if (whatsapp.trim() && !isValidPakistanPhoneClient(whatsapp.trim())) {
      nextErrors.whatsapp = 'Enter a valid Pakistan WhatsApp number (e.g. 03XX XXXXXXX).';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!service) {
      nextErrors.service = 'Please select a dental service.';
    }
    if (!preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    } else if (preferredDate < todayIso) {
      nextErrors.preferredDate = 'Preferred date cannot be in the past.';
    }
    if (!preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time slot.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setConfirmation(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          whatsapp: (sameAsPhone ? phone : whatsapp).trim(),
          service,
          preferredDate,
          preferredTime,
          message: message.trim(),
        }),
      });

      const data = (await res.json()) as BookingResponse;
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setServerError(data.message || 'Unable to submit appointment request.');
        return;
      }

      setConfirmation(data);
    } catch {
      setServerError(
        'Network error while submitting appointment. Please call +92 332 3751853 directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappSummaryUrl = confirmation?.referenceId
    ? `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
        `Assalam-o-Alaikum Toothscape & Aesthetic Clinic, I booked an appointment request.\nRef: ${confirmation.referenceId}\nName: ${name}\nService: ${service}\nDate: ${preferredDate}\nTime: ${preferredTime}`
      )}`
    : `https://wa.me/${CLINIC_INFO.whatsappNumber}`;

  return (
    <section id="appointment" className="px-5 sm:px-8 lg:px-14 py-8 sm:py-10 bg-white">
      <div className="bg-[#F2F4F7] rounded-[28px] px-6 sm:px-10 lg:px-14 pt-10 sm:pt-12 pb-8 lg:pb-0 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left Form Column */}
          <div className="lg:col-span-7 pb-4 lg:pb-12 z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] leading-[1.1] tracking-tight">
              <span className="font-normal text-[#9CA3AF]">Book </span>
              <span className="font-bold text-[#14181F]">Appointment</span>
            </h2>
            <p className="mt-2 text-xs sm:text-[13px] text-[#4B5563]">
              Toothscape &amp; Aesthetic Clinic · G2G8+82W, Mirpur Khas ·{' '}
              <a href={CLINIC_INFO.phoneHref} className="font-semibold text-[#0095CC] hover:underline tabular-nums">
                {CLINIC_INFO.phoneDisplay}
              </a>
            </p>

            {confirmation ? (
              <div
                role="status"
                className="mt-7 rounded-2xl bg-white border border-[#BCE8FB] p-6 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#0095CC] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-[#14181F]">
                      Appointment Request Saved · Reference{' '}
                      <span className="text-[#0095CC] tabular-nums">{confirmation.referenceId}</span>
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                      {confirmation.message}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={whatsappSummaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#F24E1E] hover:bg-[#D94115] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Confirm via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmation(null);
                          setMessage('');
                        }}
                        className="rounded-full bg-[#F2F4F7] hover:bg-[#E5E7EB] text-[#14181F] px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Book Another Slot
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-3.5">
                {serverError && (
                  <div
                    role="alert"
                    className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 flex items-start gap-2.5 text-xs text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{serverError}</span>
                  </div>
                )}

                {/* Row 1: Patient Name & Contact No */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="appt-name" className="sr-only">
                      Patient Name
                    </label>
                    <input
                      id="appt-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="PATIENT NAME *"
                      className="w-full rounded-full bg-white px-5 py-3.5 text-xs sm:text-[13px] text-[#14181F] placeholder:text-slate-400 placeholder:text-[11px] placeholder:tracking-wider border border-transparent focus:border-[#00B4F1] focus:outline-none shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                    />
                    {errors.name && (
                      <p className="mt-1 pl-4 text-[11px] text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="appt-phone" className="sr-only">
                      Contact Number
                    </label>
                    <input
                      id="appt-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="CONTACT NO. (03XX XXXXXXX) *"
                      className="w-full rounded-full bg-white px-5 py-3.5 text-xs sm:text-[13px] text-[#14181F] placeholder:text-slate-400 placeholder:text-[11px] placeholder:tracking-wider border border-transparent focus:border-[#00B4F1] focus:outline-none shadow-[0_1px_2px_rgba(0,0,0,0.03)] tabular-nums"
                    />
                    {errors.phone && (
                      <p className="mt-1 pl-4 text-[11px] text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Email & WhatsApp */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="appt-email" className="sr-only">
                      Email Address
                    </label>
                    <input
                      id="appt-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="EMAIL ADDRESS (OPTIONAL)"
                      className="w-full rounded-full bg-white px-5 py-3.5 text-xs sm:text-[13px] text-[#14181F] placeholder:text-slate-400 placeholder:text-[11px] placeholder:tracking-wider border border-transparent focus:border-[#00B4F1] focus:outline-none shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                    />
                    {errors.email && (
                      <p className="mt-1 pl-4 text-[11px] text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="appt-whatsapp" className="sr-only">
                      WhatsApp Number
                    </label>
                    <input
                      id="appt-whatsapp"
                      type="tel"
                      value={whatsapp}
                      disabled={sameAsPhone}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="WHATSAPP NO. (OPTIONAL)"
                      className="w-full rounded-full bg-white disabled:bg-white/70 px-5 py-3.5 text-xs sm:text-[13px] text-[#14181F] placeholder:text-slate-400 placeholder:text-[11px] placeholder:tracking-wider border border-transparent focus:border-[#00B4F1] focus:outline-none shadow-[0_1px_2px_rgba(0,0,0,0.03)] tabular-nums"
                    />
                    <label className="mt-1.5 pl-4 inline-flex items-center gap-1.5 text-[11px] text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={sameAsPhone}
                        onChange={(e) => setSameAsPhone(e.target.checked)}
                        className="rounded border-slate-300 text-[#00B4F1] focus:ring-[#00B4F1]"
                      />
                      <span>WhatsApp same as contact number</span>
                    </label>
                    {errors.whatsapp && (
                      <p className="mt-1 pl-4 text-[11px] text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{errors.whatsapp}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 3: Select Dental Service */}
                <div className="relative">
                  <label htmlFor="appt-service" className="sr-only">
                    Select Dental Service
                  </label>
                  <select
                    id="appt-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full appearance-none rounded-full bg-white px-5 py-3.5 pr-11 text-xs sm:text-[13px] font-medium text-[#14181F] border border-transparent focus:border-[#00B4F1] focus:outline-none shadow-[0_1px_2px_rgba(0,0,0,0.03)] cursor-pointer"
                  >
                    {APPOINTMENT_SERVICES.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-slate-400 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  {errors.service && (
                    <p className="mt-1 pl-4 text-[11px] text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{errors.service}</span>
                    </p>
                  )}
                </div>

                {/* Row 4: Preferred Date & Preferred Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="relative">
                    <label htmlFor="appt-date" className="sr-only">
                      Preferred Date
                    </label>
                    <Calendar
                      className="w-4 h-4 text-slate-400 pointer-events-none absolute left-4 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      id="appt-date"
                      type="date"
                      min={todayIso}
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full rounded-full bg-white pl-10 pr-4 py-3.5 text-xs sm:text-[13px] text-[#14181F] border border-transparent focus:border-[#00B4F1] focus:outline-none shadow-[0_1px_2px_rgba(0,0,0,0.03)] tabular-nums"
                    />
                    {errors.preferredDate && (
                      <p className="mt-1 pl-4 text-[11px] text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{errors.preferredDate}</span>
                      </p>
                    )}
                  </div>

                  <div className="relative">
                    <label htmlFor="appt-time" className="sr-only">
                      Preferred Time
                    </label>
                    <Clock
                      className="w-4 h-4 text-slate-400 pointer-events-none absolute left-4 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <select
                      id="appt-time"
                      required
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full appearance-none rounded-full bg-white pl-10 pr-10 py-3.5 text-xs sm:text-[13px] text-[#14181F] border border-transparent focus:border-[#00B4F1] focus:outline-none shadow-[0_1px_2px_rgba(0,0,0,0.03)] cursor-pointer"
                    >
                      <option value="">SELECT TIME *</option>
                      {APPOINTMENT_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="w-4 h-4 text-slate-400 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    {errors.preferredTime && (
                      <p className="mt-1 pl-4 text-[11px] text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{errors.preferredTime}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 5: Additional Message */}
                <div>
                  <label htmlFor="appt-message" className="sr-only">
                    Additional Message
                  </label>
                  <textarea
                    id="appt-message"
                    rows={2}
                    maxLength={500}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="ADDITIONAL MESSAGE OR SYMPTOMS (OPTIONAL)"
                    className="w-full rounded-[20px] bg-white px-5 py-3 text-xs sm:text-[13px] text-[#14181F] placeholder:text-slate-400 placeholder:text-[11px] placeholder:tracking-wider border border-transparent focus:border-[#00B4F1] focus:outline-none shadow-[0_1px_2px_rgba(0,0,0,0.03)] resize-none"
                  />
                </div>

                {/* Submit CTA */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#F24E1E] hover:bg-[#D94115] disabled:opacity-65 text-white px-7 py-3.5 text-xs font-bold uppercase tracking-wider shadow-sm transition-transform duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>SAVING REQUEST...</span>
                      </>
                    ) : (
                      <>
                        <span>BOOK APPOINTMENT</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Photorealistic Monochrome Dental Instruments */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end items-end self-end">
            {!instrumentsImgFailed ? (
              <div
                className="w-full max-w-[330px] sm:max-w-[370px] lg:max-w-[410px] -mb-8 lg:mb-0"
                style={{
                  maskImage:
                    'linear-gradient(to right, transparent 0%, black 14%, black 96%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 100%)',
                  maskComposite: 'intersect',
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, black 14%, black 96%, transparent 100%)',
                }}
              >
                <img
                  src="/src/assets/images/appointment_instruments_hand_1796635845044.jpg"
                  alt="Photorealistic monochrome photograph of gloved dental hand holding stainless steel mirror, explorer, and periodontal probe"
                  referrerPolicy="no-referrer"
                  onError={() => setInstrumentsImgFailed(true)}
                  className="w-full h-auto object-contain select-none grayscale contrast-[1.06] mix-blend-multiply"
                />
              </div>
            ) : (
              <MonochromeInstruments />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
