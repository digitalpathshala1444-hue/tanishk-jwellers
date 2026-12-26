import { useState, type FormEvent } from 'react';
import { CalendarCheck2, Clock, Copy, MapPin, Navigation, Phone } from 'lucide-react';
import { APPOINTMENT_SLOTS, INTEREST_OPTIONS, SHOWROOM_INFO } from '../data/catalog';
import type { AppointmentInput, AppointmentRecord } from '../types/jewellery';
import { generateReferenceId, validateBookingForm } from '../utils/jewellery';

interface ShowroomSectionProps {
  appointments: AppointmentRecord[];
  preselectedInterest: string;
  onAddAppointment: (record: AppointmentRecord) => void;
  onCopyPhone: () => void;
}

function getDefaultDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().split('T')[0];
}

export function ShowroomSection({
  appointments,
  preselectedInterest,
  onAddAppointment,
  onCopyPhone,
}: ShowroomSectionProps) {
  const [form, setForm] = useState<AppointmentInput>({
    fullName: '',
    phone: '',
    date: getDefaultDate(),
    slot: APPOINTMENT_SLOTS[3],
    interest: preselectedInterest || INTEREST_OPTIONS[0],
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [lastBooked, setLastBooked] = useState<AppointmentRecord | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validateBookingForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const record: AppointmentRecord = {
      ...form,
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      notes: form.notes.trim(),
      id: generateReferenceId('VST', Date.now() % 100000),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    onAddAppointment(record);
    setLastBooked(record);
    setErrors({});
    setForm((prev) => ({
      ...prev,
      fullName: '',
      phone: '',
      notes: '',
    }));
  };

  return (
    <section id="showroom" className="py-16 lg:py-20 bg-[#FAF9F6]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Showroom Address & Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#6B1424] tracking-[0.04em] mb-2">
              Visit Our Showroom
            </p>
            <h2
              className="font-display font-semibold text-[#1E1816] leading-[1.12]"
              style={{ fontSize: 'clamp(2rem, 3vw, 2.65rem)', textWrap: 'balance' }}
            >
              Tanishq Jewellery, Sitapur
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5E544F]">
              Step into our Sitapur showroom for personalized bridal styling, purity checks via
              karatmeter, and transparent old-gold exchange assistance.
            </p>

            <div className="mt-8 space-y-6 border-t border-[#E5DFD5] pt-7">
              <div className="flex items-start gap-3.5">
                <MapPin className="h-5 w-5 text-[#6B1424] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-[14px] font-semibold text-[#1E1816] font-sans">
                    Showroom Address
                  </h3>
                  <p className="mt-1 text-[15px] text-[#5E544F] leading-relaxed">
                    {SHOWROOM_INFO.addressLine1}
                    <br />
                    {SHOWROOM_INFO.addressLine2}
                  </p>
                  <p className="mt-1 text-[13px] text-[#7D726C]">{SHOWROOM_INFO.landmark}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="h-5 w-5 text-[#6B1424] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-[14px] font-semibold text-[#1E1816] font-sans">
                    Contact Number
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-3">
                    <a
                      href={SHOWROOM_INFO.phoneHref}
                      className="text-[18px] font-semibold text-[#6B1424] hover:underline tabular-nums"
                    >
                      {SHOWROOM_INFO.phoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={onCopyPhone}
                      aria-label="Copy showroom phone number"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[12px] font-medium text-[#1E1816] border border-[#D8D0C3] hover:border-[#6B1424] rounded-sm transition-colors cursor-pointer"
                    >
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="h-5 w-5 text-[#6B1424] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-[14px] font-semibold text-[#1E1816] font-sans">
                    Opening Hours
                  </h3>
                  <p className="mt-1 text-[14px] text-[#5E544F] tabular-nums">
                    Mon – Sat: {SHOWROOM_INFO.hoursWeekday}
                    <br />
                    Sunday: {SHOWROOM_INFO.hoursSunday}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={SHOWROOM_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-[#FAF9F6] bg-[#6B1424] hover:bg-[#4F0E1A] rounded-sm transition-colors min-h-[44px]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Showroom</span>
              </a>
              <a
                href={SHOWROOM_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-[#1E1816] border border-[#D4CCC0] hover:border-[#6B1424] hover:text-[#6B1424] rounded-sm transition-colors min-h-[44px]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Private Appointment Form */}
          <div id="book-visit" className="lg:col-span-7 bg-[#F3F0EA] border border-[#E2DBD0] p-6 sm:p-9 scroll-mt-24">
            <h3 className="font-display text-[28px] font-semibold text-[#1E1816] leading-tight">
              Book a Private Viewing
            </h3>
            <p className="mt-1.5 text-[14px] text-[#5E544F]">
              Reserve a complimentary consultation at NCC Chauraha, Vijaylakshmi Nagar. Our team
              will keep your shortlisted pieces ready to try on.
            </p>

            {lastBooked && (
              <div
                role="status"
                className="mt-5 p-4 bg-[#FAF9F6] border border-[#B08D57] text-[#1E1816] flex items-start gap-3"
              >
                <CalendarCheck2
                  className="h-5 w-5 text-[#6B1424] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-[14px]">
                  <p className="font-semibold">
                    Appointment Request Confirmed ({lastBooked.id})
                  </p>
                  <p className="text-[#5E544F] mt-0.5">
                    {lastBooked.fullName} · {lastBooked.date} at {lastBooked.slot} ·{' '}
                    {lastBooked.interest}
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[13px] font-medium text-[#1E1816] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                    placeholder="e.g. Ananya Mishra"
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full h-11 px-3.5 text-[14px] bg-white border border-[#DED7CC] rounded-sm text-[#1E1816] placeholder:text-[#8A7F78] focus:border-[#6B1424] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-[12px] text-[#9A1B2F]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-[13px] font-medium text-[#1E1816] mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="e.g. 91344 144"
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full h-11 px-3.5 text-[14px] bg-white border border-[#DED7CC] rounded-sm text-[#1E1816] placeholder:text-[#8A7F78] focus:border-[#6B1424] focus:outline-none tabular-nums"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-[12px] text-[#9A1B2F]">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-[13px] font-medium text-[#1E1816] mb-1.5"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                    aria-invalid={Boolean(errors.date)}
                    className="w-full h-11 px-3.5 text-[14px] bg-white border border-[#DED7CC] rounded-sm text-[#1E1816] focus:border-[#6B1424] focus:outline-none tabular-nums"
                  />
                  {errors.date && <p className="mt-1 text-[12px] text-[#9A1B2F]">{errors.date}</p>}
                </div>

                <div>
                  <label
                    htmlFor="booking-slot"
                    className="block text-[13px] font-medium text-[#1E1816] mb-1.5"
                  >
                    Preferred Time Slot
                  </label>
                  <select
                    id="booking-slot"
                    value={form.slot}
                    onChange={(e) => setForm((prev) => ({ ...prev, slot: e.target.value }))}
                    className="w-full h-11 px-3.5 text-[14px] bg-white border border-[#DED7CC] rounded-sm text-[#1E1816] focus:border-[#6B1424] focus:outline-none cursor-pointer"
                  >
                    {APPOINTMENT_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-interest"
                  className="block text-[13px] font-medium text-[#1E1816] mb-1.5"
                >
                  What Would You Like to Explore?
                </label>
                <select
                  id="booking-interest"
                  value={form.interest}
                  onChange={(e) => setForm((prev) => ({ ...prev, interest: e.target.value }))}
                  className="w-full h-11 px-3.5 text-[14px] bg-white border border-[#DED7CC] rounded-sm text-[#1E1816] focus:border-[#6B1424] focus:outline-none cursor-pointer"
                >
                  {INTEREST_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-[13px] font-medium text-[#1E1816] mb-1.5"
                >
                  Notes (Optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                  placeholder="Share occasion, approximate budget, or design codes..."
                  className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#DED7CC] rounded-sm text-[#1E1816] placeholder:text-[#8A7F78] focus:border-[#6B1424] focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3.5 text-[14px] font-medium text-[#FAF9F6] bg-[#6B1424] hover:bg-[#4F0E1A] rounded-sm transition-colors cursor-pointer min-h-[44px]"
              >
                Confirm Showroom Visit
              </button>
            </form>

            {appointments.length > 0 && (
              <div className="mt-7 pt-5 border-t border-[#D8D0C3]">
                <p className="text-[12px] font-medium text-[#5E544F] mb-2.5 tabular-nums">
                  Your Recent Demo Appointments ({appointments.length})
                </p>
                <ul className="space-y-2 text-[13px]">
                  {appointments.slice(0, 3).map((appt) => (
                    <li
                      key={appt.id}
                      className="flex flex-wrap items-center justify-between gap-2 text-[#1E1816]"
                    >
                      <span>
                        <span className="font-semibold tabular-nums">{appt.id}</span>
                        <span aria-hidden="true" className="mx-1.5 text-[#B08D57]">
                          ·
                        </span>
                        {appt.fullName}
                      </span>
                      <span className="text-[#5E544F] tabular-nums">
                        {appt.date} at {appt.slot}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
