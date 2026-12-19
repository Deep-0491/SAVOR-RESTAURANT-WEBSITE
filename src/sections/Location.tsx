import { motion, useReducedMotion } from 'framer-motion';
import { Clock, Compass, Mail, MapPin, Phone } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../context/LanguageContext';

export function Location() {
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#F6F3EC] border-t border-[#171614]/12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Contact & Hours Information */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <SectionHeading
              eyebrow={t.location.eyebrow}
              title={t.location.title}
              accentWord={t.location.accentWord}
              description={t.location.description}
            />

            <div className="divide-y divide-[#171614]/12 border-y border-[#171614]/12">
              <div className="flex items-start gap-4 py-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#8F6D32]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6C675E]">
                    {t.location.addressLabel}
                  </p>
                  <p className="mt-1 text-base font-medium text-[#171614]">
                    {t.location.addressValue}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#8F6D32]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6C675E]">
                    {t.location.hoursLabel}
                  </p>
                  <p className="mt-1 text-sm text-[#171614]">{t.location.hoursLine1}</p>
                  <p className="mt-0.5 text-sm text-[#171614]">{t.location.hoursLine2}</p>
                  <p className="mt-0.5 text-xs text-[#8F6D32]">{t.location.hoursClosed}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8F6D32]" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6C675E]">
                      {t.location.phoneLabel}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#171614]">
                      {t.location.phoneValue}
                    </p>
                    <p className="text-[11px] text-[#6C675E]">{t.location.phoneSub}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8F6D32]" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6C675E]">
                      {t.location.emailLabel}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#171614] break-all">
                      {t.location.emailValue}
                    </p>
                    <p className="text-[11px] text-[#6C675E]">{t.location.emailSub}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Architectural Map Visual Placeholder */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col border border-[#171614]/15 bg-[#EAE4D9]"
          >
            <div className="flex items-center justify-between border-b border-[#171614]/12 bg-[#FAF8F4] px-5 py-3 text-[11px] uppercase tracking-[0.14em] text-[#5A554C]">
              <span className="inline-flex items-center gap-2">
                <Compass className="h-3.5 w-3.5 text-[#8F6D32]" />
                {t.location.mapTopLeft}
              </span>
              <span>{t.location.mapTopRight}</span>
            </div>

            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] overflow-hidden bg-[#1D1B18] p-6 sm:p-10 flex items-center justify-center">
              {/* Stylized Architectural Street Grid SVG */}
              <svg
                viewBox="0 0 800 500"
                className="absolute inset-0 h-full w-full object-cover opacity-80"
                role="img"
                aria-label={t.location.mapTopLeft}
              >
                <rect width="800" height="500" fill="#1D1B18" />

                <g stroke="#F6F3EC" strokeOpacity="0.1" strokeWidth="1.5" fill="none">
                  <path d="M0 110 H800" />
                  <path d="M0 240 H800" />
                  <path d="M0 370 H800" />
                  <path d="M160 0 V500" />
                  <path d="M380 0 V500" />
                  <path d="M610 0 V500" />
                  <path d="M90 480 L720 40" strokeOpacity="0.06" strokeWidth="2" />
                </g>

                <g stroke="#B8924E" strokeOpacity="0.32" strokeWidth="3" fill="none">
                  <path d="M0 240 C210 240, 320 210, 460 210 C590 210, 690 245, 800 245" />
                  <path d="M380 0 L380 500" />
                </g>

                <rect
                  x="335"
                  y="175"
                  width="90"
                  height="65"
                  fill="#2A2722"
                  stroke="#B8924E"
                  strokeWidth="1.5"
                />

                <g fill="#F6F3EC" fillOpacity="0.45" fontSize="11" letterSpacing="2">
                  <text x="45" y="226">{t.location.mapStreet1}</text>
                  <text x="394" y="75">{t.location.mapStreet2}</text>
                  <text x="530" y="355">{t.location.mapStreet3}</text>
                </g>
              </svg>

              {/* Foreground Location Marker Card */}
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#B8924E] bg-[#171614] shadow-lg">
                  <span className="h-3 w-3 rounded-full bg-[#B8924E]" />
                  <span className="absolute inset-0 rounded-full border border-[#B8924E]/50 animate-ping" />
                </div>

                <div className="mt-4 border border-[#F6F3EC]/20 bg-[#171614]/92 backdrop-blur-sm px-6 py-4 text-[#F6F3EC] max-w-xs">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B8924E]">
                    {t.location.mapPinEyebrow}
                  </p>
                  <p className="mt-1 font-serif text-xl">{t.location.mapPinTitle}</p>
                  <p className="mt-1 text-xs text-[#F6F3EC]/65">
                    {t.location.mapPinSub}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
