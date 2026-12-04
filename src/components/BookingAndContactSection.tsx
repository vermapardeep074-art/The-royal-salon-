import { FormEvent, useEffect, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Navigation,
  Phone,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  PRINCIPAL_DIRECTORS,
  SALON_SERVICES,
  SAMPLE_CONTACT_INFO,
  SENIOR_SPECIALISTS,
} from '../data/salonData';

interface BookingAndContactSectionProps {
  selectedServiceId: string;
  selectedStylist: string;
  onChangeService: (serviceId: string) => void;
  onChangeStylist: (stylistName: string) => void;
}

interface BookingFormState {
  fullName: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  notes: string;
}

interface DemoConfirmation {
  referenceCode: string;
  fullName: string;
  email: string;
  phone: string;
  serviceName: string;
  stylistName: string;
  date: string;
  timeSlot: string;
}

const TIME_SLOTS = [
  '10:00 AM (Morning Suite)',
  '12:30 PM (Midday Session)',
  '03:00 PM (Afternoon Atelier)',
  '05:30 PM (Evening Glow)',
];

const ALL_STYLIST_OPTIONS = [
  'First Available Master Stylist',
  ...PRINCIPAL_DIRECTORS.map((d) => d.name),
  ...SENIOR_SPECIALISTS.map((s) => s.name),
];

export function BookingAndContactSection({
  selectedServiceId,
  selectedStylist,
  onChangeService,
  onChangeStylist,
}: BookingAndContactSectionProps) {
  const [formState, setFormState] = useState<BookingFormState>({
    fullName: '',
    email: '',
    phone: '',
    date: '',
    timeSlot: TIME_SLOTS[0],
    notes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [confirmation, setConfirmation] = useState<DemoConfirmation | null>(null);
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [copiedWhatsapp, setCopiedWhatsapp] = useState(false);

  // Interactive Map Placeholder State
  const [mapZoom, setMapZoom] = useState<number>(1);
  const [pinFocused, setPinFocused] = useState<boolean>(true);

  const selectedService =
    SALON_SERVICES.find((s) => s.id === selectedServiceId) ?? SALON_SERVICES[0];

  useEffect(() => {
    if (!whatsappOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setWhatsappOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [whatsappOpen]);

  const validateForm = (): boolean => {
    const nextErrors: Partial<Record<keyof BookingFormState, string>> = {};

    if (!formState.fullName.trim() || formState.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter a name for the demonstration summary.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formState.email.trim())) {
      nextErrors.email = 'Please enter a valid email format (e.g. guest@example.com).';
    }

    const digitsOnly = formState.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter at least 7 digits (sample format accepted).';
    }

    if (!formState.date) {
      nextErrors.date = 'Please select a preferred date.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setConfirmation({
      referenceCode: `DEMO-TRS-${randomCode}`,
      fullName: formState.fullName.trim(),
      email: formState.email.trim(),
      phone: formState.phone.trim(),
      serviceName: selectedService.name,
      stylistName: selectedStylist || ALL_STYLIST_OPTIONS[0],
      date: formState.date,
      timeSlot: formState.timeSlot,
    });
  };

  const handleResetDemo = () => {
    setConfirmation(null);
    setErrors({});
    setFormState({
      fullName: '',
      email: '',
      phone: '',
      date: '',
      timeSlot: TIME_SLOTS[0],
      notes: '',
    });
  };

  const whatsappPreviewMessage = `Hello THE ROYAL STUDIO (Demo Showcase) — I would like to preview a demonstration appointment for ${selectedService.name} with ${
    selectedStylist || ALL_STYLIST_OPTIONS[0]
  }${formState.date ? ` on ${formState.date}` : ''} (${formState.timeSlot}).`;

  const handleCopyWhatsappMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappPreviewMessage);
      setCopiedWhatsapp(true);
      setTimeout(() => setCopiedWhatsapp(false), 2000);
    } catch {
      setCopiedWhatsapp(true);
      setTimeout(() => setCopiedWhatsapp(false), 2000);
    }
  };

  return (
    <section id="booking" className="py-20 md:py-28 bg-[#080808] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section Intro */}
        <div className="max-w-2xl mb-14">
          <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] font-medium mb-3">
            Reservations & Concierge · Demonstration Mode
          </p>
          <h2
            className="font-display font-medium text-[#F4F1EA] leading-[1.1]"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3.15rem)' }}
          >
            Request a Demo Appointment
          </h2>
          <p className="text-sm sm:text-base text-[#A39E93] mt-3 leading-relaxed">
            Experience the interactive booking workflow below. Submitting this form generates an
            instant client-side demonstration confirmation—no personal data is transmitted and no
            real appointment is booked.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Appointment Form & WhatsApp Concierge */}
          <div className="lg:col-span-7 bg-[#111111] border border-white/10 p-6 sm:p-9">
            {confirmation ? (
              <div
                role="status"
                aria-live="polite"
                className="space-y-6"
              >
                <div className="flex items-start gap-4 pb-6 border-b border-white/10">
                  <div className="w-11 h-11 shrink-0 bg-[#1B1811] border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37]">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs tracking-[0.16em] uppercase text-[#D4AF37] font-medium">
                      Demo Confirmation · Not a Real Booking
                    </p>
                    <h3 className="font-display text-3xl text-[#F4F1EA] font-medium mt-1">
                      Demonstration Request Recorded
                    </h3>
                    <p className="text-sm text-[#A39E93] mt-1">
                      This is a simulated confirmation preview for demonstration purposes only. No
                      real salon reservation or message was sent.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.12em] text-[#A39E93]">
                      Demo Reference ID
                    </dt>
                    <dd className="text-[#D4AF37] font-medium tabular-nums mt-1">
                      {confirmation.referenceCode}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.12em] text-[#A39E93]">
                      Guest Name
                    </dt>
                    <dd className="text-[#F4F1EA] mt-1">{confirmation.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.12em] text-[#A39E93]">
                      Selected Service
                    </dt>
                    <dd className="text-[#F4F1EA] mt-1">{confirmation.serviceName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.12em] text-[#A39E93]">
                      Preferred Stylist
                    </dt>
                    <dd className="text-[#F4F1EA] mt-1">{confirmation.stylistName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.12em] text-[#A39E93]">
                      Requested Date & Time
                    </dt>
                    <dd className="text-[#F4F1EA] tabular-nums mt-1">
                      {confirmation.date} · {confirmation.timeSlot}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.12em] text-[#A39E93]">
                      Sample Contact Entered
                    </dt>
                    <dd className="text-[#C9C3B8] mt-1 truncate">
                      {confirmation.email} · {confirmation.phone}
                    </dd>
                  </div>
                </dl>

                <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleResetDemo}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.12em] uppercase bg-[#D4AF37] text-[#080808] hover:bg-[#E3C15A] transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Book Another Demo Slot</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setWhatsappOpen(true)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium tracking-[0.12em] uppercase border border-[#D4AF37]/40 text-[#F4F1EA] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>Preview WhatsApp Concierge</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                  <h3 className="font-display text-2xl text-[#F4F1EA] font-medium">
                    Appointment Preferences
                  </h3>
                  <span className="text-xs text-[#D4AF37]">
                    Demo Form · Simulated Confirmation
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs tracking-[0.1em] uppercase text-[#C9C3B8] mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={formState.fullName}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      placeholder="Sample Guest Name"
                      className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/15 text-sm text-[#F4F1EA] placeholder:text-[#6D685E] focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-[#E58D8D] mt-1.5">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs tracking-[0.1em] uppercase text-[#C9C3B8] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="guest@example.com"
                      className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/15 text-sm text-[#F4F1EA] placeholder:text-[#6D685E] focus:border-[#D4AF37] focus:outline-none transition-colors"
                    />
                    {errors.email && (
                      <p className="text-xs text-[#E58D8D] mt-1.5">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs tracking-[0.1em] uppercase text-[#C9C3B8] mb-2"
                    >
                      Phone Number (Sample)
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="+00 000 000 0000"
                      className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/15 text-sm text-[#F4F1EA] placeholder:text-[#6D685E] focus:border-[#D4AF37] focus:outline-none transition-colors tabular-nums"
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#E58D8D] mt-1.5">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs tracking-[0.1em] uppercase text-[#C9C3B8] mb-2"
                    >
                      Service Selection
                    </label>
                    <select
                      id="booking-service"
                      value={selectedServiceId}
                      onChange={(e) => onChangeService(e.target.value)}
                      className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/15 text-sm text-[#F4F1EA] focus:border-[#D4AF37] focus:outline-none transition-colors"
                    >
                      {SALON_SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.name} (Demo ${service.demoPriceUsd} / £{service.demoPriceGbp})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-stylist"
                      className="block text-xs tracking-[0.1em] uppercase text-[#C9C3B8] mb-2"
                    >
                      Preferred Stylist
                    </label>
                    <select
                      id="booking-stylist"
                      value={selectedStylist || ALL_STYLIST_OPTIONS[0]}
                      onChange={(e) => onChangeStylist(e.target.value)}
                      className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/15 text-sm text-[#F4F1EA] focus:border-[#D4AF37] focus:outline-none transition-colors"
                    >
                      {ALL_STYLIST_OPTIONS.map((stylist) => (
                        <option key={stylist} value={stylist}>
                          {stylist}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs tracking-[0.1em] uppercase text-[#C9C3B8] mb-2"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={formState.date}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, date: e.target.value }))
                      }
                      className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/15 text-sm text-[#F4F1EA] focus:border-[#D4AF37] focus:outline-none transition-colors tabular-nums [color-scheme:dark]"
                    />
                    {errors.date && (
                      <p className="text-xs text-[#E58D8D] mt-1.5">{errors.date}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-xs tracking-[0.1em] uppercase text-[#C9C3B8] mb-2"
                  >
                    Preferred Time Window
                  </label>
                  <select
                    id="booking-time"
                    value={formState.timeSlot}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, timeSlot: e.target.value }))
                    }
                    className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/15 text-sm text-[#F4F1EA] focus:border-[#D4AF37] focus:outline-none transition-colors"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs tracking-[0.1em] uppercase text-[#C9C3B8] mb-2"
                  >
                    Consultation Notes (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={formState.notes}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    placeholder="Share hair history, bridal timing, or skincare goals for this demonstration..."
                    className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/15 text-sm text-[#F4F1EA] placeholder:text-[#6D685E] focus:border-[#D4AF37] focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 text-xs font-semibold tracking-[0.14em] uppercase bg-[#D4AF37] text-[#080808] hover:bg-[#E3C15A] transition-colors whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <span>Confirm Demo Appointment</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setWhatsappOpen(true)}
                    className="inline-flex items-center justify-center gap-2 py-3.5 px-5 text-xs font-semibold tracking-[0.12em] uppercase bg-[#141A15] border border-[#25D366]/45 text-[#E8F5EC] hover:border-[#25D366] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                    <span>WhatsApp Booking (Demo)</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Sample Contact Details + Google Maps Placeholder */}
          <div id="contact" className="lg:col-span-5 space-y-6">
            {/* Sample Contact Details Card */}
            <div className="bg-[#111111] border border-white/10 p-6 sm:p-8">
              <p className="text-xs tracking-[0.16em] uppercase text-[#D4AF37] font-medium mb-2">
                {SAMPLE_CONTACT_INFO.bannerLabel}
              </p>
              <h3 className="font-display text-3xl text-[#F4F1EA] font-medium mb-6">
                Sample Concierge Details
              </h3>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.1em] text-[#A39E93] mb-0.5">
                      Sample Address (Placeholder)
                    </p>
                    <p className="text-[#F4F1EA]">{SAMPLE_CONTACT_INFO.addressLine1}</p>
                    <p className="text-[#C9C3B8]">{SAMPLE_CONTACT_INFO.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.1em] text-[#A39E93] mb-0.5">
                      Sample Telephone
                    </p>
                    <p className="text-[#F4F1EA] tabular-nums">{SAMPLE_CONTACT_INFO.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail
                    className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.1em] text-[#A39E93] mb-0.5">
                      Sample Email
                    </p>
                    <p className="text-[#F4F1EA]">{SAMPLE_CONTACT_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-white/10">
                  <Clock
                    className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div className="w-full">
                    <p className="text-xs uppercase tracking-[0.1em] text-[#A39E93] mb-2">
                      Sample Atelier Hours
                    </p>
                    <ul className="space-y-1.5">
                      {SAMPLE_CONTACT_INFO.hours.map((entry) => (
                        <li
                          key={entry.days}
                          className="flex items-center justify-between gap-4 text-xs sm:text-sm"
                        >
                          <span className="text-[#C9C3B8]">{entry.days}</span>
                          <span className="text-[#F4F1EA] tabular-nums">{entry.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Google Maps Placeholder */}
            <div className="bg-[#111111] border border-white/10 overflow-hidden">
              <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#F4F1EA]">
                    Google Maps Placeholder
                  </p>
                  <p className="text-[11px] text-[#A39E93]">
                    Conceptual Street Grid · No Real Physical Address
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Zoom out map placeholder"
                    onClick={() => setMapZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
                    className="w-8 h-8 border border-white/15 text-[#F4F1EA] hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom in map placeholder"
                    onClick={() => setMapZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
                    className="w-8 h-8 border border-white/15 text-[#F4F1EA] hover:border-[#D4AF37] hover:text-[#D4AF37] flex items-center justify-center transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Center map pin"
                    onClick={() => {
                      setMapZoom(1);
                      setPinFocused(true);
                    }}
                    className="w-8 h-8 border border-white/15 text-[#D4AF37] hover:border-[#D4AF37] flex items-center justify-center transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="relative h-64 bg-[#0A0A09] overflow-hidden select-none">
                <svg
                  viewBox="0 0 600 320"
                  aria-label="Conceptual Google Maps placeholder graphic for THE ROYAL STUDIO"
                  className="w-full h-full transition-transform duration-300 ease-out"
                  style={{ transform: `scale(${mapZoom})` }}
                >
                  {/* Subtle Dark City Blocks */}
                  <rect width="600" height="320" fill="#0B0B0A" />
                  <g fill="#131311" stroke="#232018" strokeWidth="1">
                    <rect x="24" y="20" width="120" height="72" />
                    <rect x="168" y="20" width="140" height="72" />
                    <rect x="334" y="20" width="118" height="72" />
                    <rect x="476" y="20" width="100" height="72" />

                    <rect x="24" y="116" width="120" height="86" />
                    <rect x="168" y="116" width="140" height="86" fill="#181611" stroke="#D4AF37" strokeOpacity="0.35" />
                    <rect x="334" y="116" width="118" height="86" />
                    <rect x="476" y="116" width="100" height="86" />

                    <rect x="24" y="226" width="120" height="74" />
                    <rect x="168" y="226" width="140" height="74" />
                    <rect x="334" y="226" width="118" height="74" />
                    <rect x="476" y="226" width="100" height="74" />
                  </g>

                  {/* Avenues & Streets */}
                  <g stroke="#2C261A" strokeWidth="2">
                    <line x1="0" y1="104" x2="600" y2="104" />
                    <line x1="0" y1="214" x2="600" y2="214" />
                    <line x1="156" y1="0" x2="156" y2="320" />
                    <line x1="321" y1="0" x2="321" y2="320" />
                    <line x1="464" y1="0" x2="464" y2="320" />
                  </g>

                  {/* Gold Diagonal Avenue */}
                  <line
                    x1="0"
                    y1="286"
                    x2="600"
                    y2="34"
                    stroke="#D4AF37"
                    strokeOpacity="0.22"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                  />

                  {/* Street Labels */}
                  <g fill="#7F796D" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="1.5">
                    <text x="176" y="99">ATELIER ROW (SAMPLE)</text>
                    <text x="342" y="209">CONCEPT BOULEVARD</text>
                  </g>

                  {/* Interactive Studio Pin */}
                  <g
                    transform="translate(238, 158)"
                    onClick={() => setPinFocused((prev) => !prev)}
                    className="cursor-pointer"
                  >
                    <circle r="22" fill="#D4AF37" fillOpacity="0.14" />
                    <circle r="9" fill="#D4AF37" />
                    <circle r="3.5" fill="#080808" />
                  </g>
                </svg>

                {pinFocused && (
                  <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-xs bg-[#080808]/95 border border-[#D4AF37]/40 px-4 py-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-base text-[#F4F1EA] leading-tight">
                        THE ROYAL STUDIO
                      </p>
                      <p className="text-[11px] text-[#A39E93] mt-0.5">
                        Demo Map Placeholder · 000 Atelier Row
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPinFocused(false)}
                      aria-label="Hide map pin card"
                      className="text-[#A39E93] hover:text-[#F4F1EA] p-1"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Concierge Demo Modal */}
      {whatsappOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="WhatsApp Concierge Demo Preview"
          className="fixed inset-0 z-50 bg-[#050505]/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="max-w-lg w-full bg-[#121212] border border-[#D4AF37]/40 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#141A15] border border-[#25D366]/50 flex items-center justify-center text-[#25D366]">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.14em] uppercase text-[#D4AF37]">
                    Demo Concierge Preview
                  </p>
                  <h3 className="font-display text-2xl text-[#F4F1EA] font-medium">
                    WhatsApp Booking Simulation
                  </h3>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close WhatsApp preview"
                onClick={() => setWhatsappOpen(false)}
                className="w-9 h-9 border border-white/15 text-[#A39E93] hover:text-[#F4F1EA] hover:border-[#D4AF37] flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-5 space-y-4">
              <p className="text-xs text-[#A39E93] leading-relaxed">
                Because this website is a demonstration showcase with no real salon telephone
                number, external WhatsApp dispatch is disabled. Below is the formatted concierge
                message generated from your current selections.
              </p>

              <div className="p-4 bg-[#090909] border border-white/10 text-xs space-y-2">
                <div className="flex items-center justify-between text-[#A39E93]">
                  <span>Target Demo Line</span>
                  <span className="text-[#F4F1EA] tabular-nums">
                    {SAMPLE_CONTACT_INFO.whatsappNumber}
                  </span>
                </div>
                <div className="pt-2 border-t border-white/10 text-sm text-[#E8E2D5] leading-relaxed">
                  {whatsappPreviewMessage}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => setWhatsappOpen(false)}
                className="px-4 py-2.5 text-xs font-medium text-[#C9C3B8] border border-white/15 hover:text-[#F4F1EA] transition-colors"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleCopyWhatsappMessage}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase bg-[#D4AF37] text-[#080808] hover:bg-[#E3C15A] transition-colors"
              >
                {copiedWhatsapp ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Demo Message Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Demo Message</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
