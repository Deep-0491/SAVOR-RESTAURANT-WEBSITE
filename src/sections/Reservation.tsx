import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, CheckCircle2, Clock, RotateCcw, Users } from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../context/LanguageContext';

function getTodayLocalISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

interface ReservationFormValues {
  guestName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequests?: string;
}

const GUEST_OPTIONS = ['1', '2', '3', '4', '5', '6', '8', '10', '12'];

export function Reservation() {
  const prefersReducedMotion = useReducedMotion();
  const { lang, t } = useLanguage();
  const todayISO = useMemo(() => getTodayLocalISO(), []);
  const [isSubmittingDemo, setIsSubmittingDemo] = useState(false);
  const [submittedRequest, setSubmittedRequest] =
    useState<ReservationFormValues | null>(null);

  const reservationSchema = useMemo(
    () =>
      z.object({
        guestName: z
          .string()
          .trim()
          .min(2, t.reservation.validation.nameMin)
          .max(80, t.reservation.validation.nameMax),
        email: z.string().trim().email(t.reservation.validation.emailInvalid),
        phone: z
          .string()
          .trim()
          .refine((val) => {
            const digits = val.replace(/\D/g, '');
            return digits.length >= 10 && digits.length <= 15;
          }, t.reservation.validation.phoneInvalid),
        date: z
          .string()
          .min(1, t.reservation.validation.dateRequired)
          .refine((val) => val >= getTodayLocalISO(), {
            message: t.reservation.validation.datePast,
          }),
        time: z.string().min(1, t.reservation.validation.timeRequired),
        guests: z
          .string()
          .min(1, t.reservation.validation.guestsInvalid)
          .refine((val) => {
            const n = Number(val);
            return Number.isInteger(n) && n >= 1 && n <= 12;
          }, t.reservation.validation.guestsInvalid),
        specialRequests: z
          .string()
          .max(300, t.reservation.validation.specialMax)
          .optional(),
      }),
    [t]
  );

  const {
    register,
    handleSubmit,
    reset,
    trigger,
    formState: { errors, isSubmitted },
  } = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      guestName: '',
      email: '',
      phone: '',
      date: todayISO,
      time: '7:30 PM (Prime Seating)',
      guests: '2',
      specialRequests: '',
    },
  });

  useEffect(() => {
    if (isSubmitted && Object.keys(errors).length > 0) {
      void trigger();
    }
  }, [lang, isSubmitted, trigger]);

  const onSubmit = async (data: ReservationFormValues) => {
    setIsSubmittingDemo(true);
    await new Promise((resolve) => window.setTimeout(resolve, 650));
    setIsSubmittingDemo(false);
    setSubmittedRequest(data);
  };

  const handleReset = () => {
    setSubmittedRequest(null);
    reset({
      guestName: '',
      email: '',
      phone: '',
      date: todayISO,
      time: '7:30 PM (Prime Seating)',
      guests: '2',
      specialRequests: '',
    });
  };

  const getLocalizedTimeLabel = (val: string) =>
    t.reservation.timeSlots.find((slot) => slot.value === val)?.label ?? val;

  return (
    <section
      id="reservation"
      className="py-20 sm:py-28 bg-[#ECE6DA]/65 border-t border-[#171614]/12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Editorial Hospitality Details */}
          <div className="lg:col-span-5 space-y-8">
            <SectionHeading
              eyebrow={t.reservation.eyebrow}
              title={t.reservation.title}
              accentWord={t.reservation.accentWord}
              description={t.reservation.description}
            />

            <div className="space-y-4 border-t border-[#171614]/12 pt-6 text-sm text-[#5A554C]">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8F6D32]" />
                <div>
                  <p className="font-medium text-[#171614]">
                    {t.reservation.seatingsTitle}
                  </p>
                  <p>{t.reservation.seatingsDetail}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#8F6D32]" />
                <div>
                  <p className="font-medium text-[#171614]">
                    {t.reservation.privateTitle}
                  </p>
                  <p>{t.reservation.privateDetail}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#8F6D32]" />
                <div>
                  <p className="font-medium text-[#171614]">
                    {t.reservation.dressTitle}
                  </p>
                  <p>{t.reservation.dressDetail}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 border border-[#171614]/15 bg-[#FAF8F4] p-6 sm:p-10"
          >
            {submittedRequest ? (
              <div role="status" aria-live="polite" className="space-y-6 py-4">
                <div className="inline-flex h-12 w-12 items-center justify-center border border-[#2D6A4F]/30 bg-[#2D6A4F]/10 text-[#2D6A4F]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8F6D32]">
                    {t.reservation.success.eyebrow}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171614]">
                    {t.reservation.success.headingPrefix} {submittedRequest.guestName}
                  </h3>
                  <p className="mt-3 border-l-2 border-[#B8924E] pl-4 text-sm sm:text-base leading-relaxed text-[#171614]">
                    {t.reservation.success.message}
                  </p>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-[#171614]/12 py-5 text-sm">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#6C675E]">
                      {t.reservation.success.dateTimeLabel}
                    </dt>
                    <dd className="mt-1 font-medium text-[#171614]">
                      {submittedRequest.date} •{' '}
                      {getLocalizedTimeLabel(submittedRequest.time)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#6C675E]">
                      {t.reservation.success.partySizeLabel}
                    </dt>
                    <dd className="mt-1 font-medium text-[#171614]">
                      {submittedRequest.guests}{' '}
                      {Number(submittedRequest.guests) === 1
                        ? t.reservation.guestSingular
                        : t.reservation.guestPlural}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#6C675E]">
                      {t.reservation.success.contactLabel}
                    </dt>
                    <dd className="mt-1 font-medium text-[#171614]">
                      {submittedRequest.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-[#6C675E]">
                      {t.reservation.success.phoneLabel}
                    </dt>
                    <dd className="mt-1 font-medium text-[#171614]">
                      {submittedRequest.phone}
                    </dd>
                  </div>
                  {submittedRequest.specialRequests && (
                    <div className="sm:col-span-2">
                      <dt className="text-[11px] uppercase tracking-[0.14em] text-[#6C675E]">
                        {t.reservation.success.specialLabel}
                      </dt>
                      <dd className="mt-1 text-[#5A554C]">
                        {submittedRequest.specialRequests}
                      </dd>
                    </div>
                  )}
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 border border-[#171614] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#171614] transition-colors hover:bg-[#171614] hover:text-[#F6F3EC] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t.reservation.success.resetButton}</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
                <div className="flex items-center justify-between border-b border-[#171614]/12 pb-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#171614]">
                    {t.reservation.formHeader}
                  </span>
                  <span className="text-[11px] text-[#6C675E]">
                    <span className="text-[#9E3B33]">*</span> {t.reservation.requiredNote}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Guest Name */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="guestName"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#171614]"
                    >
                      {t.reservation.fields.guestNameLabel}{' '}
                      <span className="text-[#9E3B33]">*</span>
                    </label>
                    <input
                      id="guestName"
                      type="text"
                      placeholder={t.reservation.fields.guestNamePlaceholder}
                      aria-invalid={Boolean(errors.guestName)}
                      {...register('guestName')}
                      className="mt-2 w-full border border-[#171614]/20 bg-[#F6F3EC] px-4 py-3 text-sm text-[#171614] placeholder:text-[#6C675E]/60 focus:border-[#B8924E] focus:outline-none"
                    />
                    {errors.guestName && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9E3B33]">
                        {errors.guestName.message}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#171614]"
                    >
                      {t.reservation.fields.emailLabel}{' '}
                      <span className="text-[#9E3B33]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder={t.reservation.fields.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      {...register('email')}
                      className="mt-2 w-full border border-[#171614]/20 bg-[#F6F3EC] px-4 py-3 text-sm text-[#171614] placeholder:text-[#6C675E]/60 focus:border-[#B8924E] focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9E3B33]">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#171614]"
                    >
                      {t.reservation.fields.phoneLabel}{' '}
                      <span className="text-[#9E3B33]">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder={t.reservation.fields.phonePlaceholder}
                      aria-invalid={Boolean(errors.phone)}
                      {...register('phone')}
                      className="mt-2 w-full border border-[#171614]/20 bg-[#F6F3EC] px-4 py-3 text-sm text-[#171614] placeholder:text-[#6C675E]/60 focus:border-[#B8924E] focus:outline-none"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9E3B33]">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  {/* Date */}
                  <div>
                    <label
                      htmlFor="date"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#171614]"
                    >
                      {t.reservation.fields.dateLabel}{' '}
                      <span className="text-[#9E3B33]">*</span>
                    </label>
                    <input
                      id="date"
                      type="date"
                      min={todayISO}
                      aria-invalid={Boolean(errors.date)}
                      {...register('date')}
                      className="mt-2 w-full border border-[#171614]/20 bg-[#F6F3EC] px-4 py-3 text-sm text-[#171614] focus:border-[#B8924E] focus:outline-none"
                    />
                    {errors.date && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9E3B33]">
                        {errors.date.message}
                      </p>
                    )}
                  </div>

                  {/* Preferred Time */}
                  <div>
                    <label
                      htmlFor="time"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#171614]"
                    >
                      {t.reservation.fields.timeLabel}{' '}
                      <span className="text-[#9E3B33]">*</span>
                    </label>
                    <select
                      id="time"
                      aria-invalid={Boolean(errors.time)}
                      {...register('time')}
                      className="mt-2 w-full border border-[#171614]/20 bg-[#F6F3EC] px-4 py-3 text-sm text-[#171614] focus:border-[#B8924E] focus:outline-none"
                    >
                      {t.reservation.timeSlots.map((slot) => (
                        <option key={slot.value} value={slot.value}>
                          {slot.label}
                        </option>
                      ))}
                    </select>
                    {errors.time && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9E3B33]">
                        {errors.time.message}
                      </p>
                    )}
                  </div>

                  {/* Number of Guests */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="guests"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#171614]"
                    >
                      {t.reservation.fields.guestsLabel}{' '}
                      <span className="text-[#9E3B33]">*</span>
                    </label>
                    <select
                      id="guests"
                      aria-invalid={Boolean(errors.guests)}
                      {...register('guests')}
                      className="mt-2 w-full border border-[#171614]/20 bg-[#F6F3EC] px-4 py-3 text-sm text-[#171614] focus:border-[#B8924E] focus:outline-none"
                    >
                      {GUEST_OPTIONS.map((count) => (
                        <option key={count} value={count}>
                          {count}{' '}
                          {Number(count) === 1
                            ? t.reservation.guestSingular
                            : t.reservation.guestPlural}
                        </option>
                      ))}
                    </select>
                    {errors.guests && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9E3B33]">
                        {errors.guests.message}
                      </p>
                    )}
                  </div>

                  {/* Special Requests */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="specialRequests"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#171614]"
                    >
                      {t.reservation.fields.specialLabel}{' '}
                      <span className="font-normal text-[#6C675E]">
                        {t.reservation.fields.specialOptional}
                      </span>
                    </label>
                    <textarea
                      id="specialRequests"
                      rows={3}
                      placeholder={t.reservation.fields.specialPlaceholder}
                      aria-invalid={Boolean(errors.specialRequests)}
                      {...register('specialRequests')}
                      className="mt-2 w-full resize-none border border-[#171614]/20 bg-[#F6F3EC] px-4 py-3 text-sm text-[#171614] placeholder:text-[#6C675E]/60 focus:border-[#B8924E] focus:outline-none"
                    />
                    {errors.specialRequests && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9E3B33]">
                        {errors.specialRequests.message}
                      </p>
                    )}
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  loading={isSubmittingDemo}
                  className="w-full"
                >
                  {isSubmittingDemo
                    ? t.reservation.submitLoading
                    : t.reservation.submitIdle}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
