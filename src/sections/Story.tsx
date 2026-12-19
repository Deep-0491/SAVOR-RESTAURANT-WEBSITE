import { motion, useReducedMotion } from 'framer-motion';
import storyHospitalityImg from '../assets/story-hospitality.jpg';
import storyCornerImg from '../assets/story-corner.jpg';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../context/LanguageContext';

export function Story() {
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();

  return (
    <section id="story" className="py-20 sm:py-28 bg-[#F6F3EC] border-t border-[#171614]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.story.eyebrow}
          title={t.story.title}
          accentWord={t.story.accentWord}
          className="mb-12 sm:mb-16"
        />

        {/* Asymmetric Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Primary Photograph */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="group relative overflow-hidden border border-[#171614]/15 bg-[#EAE4D9]">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={storyHospitalityImg}
                  alt={t.story.leftImageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#171614]/12 bg-[#FAF8F4] px-4 py-3 text-[11px] uppercase tracking-[0.14em] text-[#5A554C]">
                <span>{t.story.leftFooterLeft}</span>
                <span className="text-[#8F6D32]">{t.story.leftFooterRight}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Lead & Inset Sub-composition */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col justify-between gap-10"
          >
            {/* Large Typographic Lead Statement with Bronze Inline Accents */}
            <p className="font-serif text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.35] tracking-[-0.01em] text-[#171614]">
              {t.story.leadBefore}
              <span className="text-[#8F6D32]">{t.story.leadAccent}</span>
              {t.story.leadAfter}
            </p>

            {/* Editorial Narrative + Inset Alcove Photograph */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end border-t border-[#171614]/12 pt-8">
              <div className="sm:col-span-7 space-y-4">
                <p className="text-sm leading-relaxed text-[#5A554C]">
                  {t.story.paragraph1}
                </p>
                <p className="text-sm leading-relaxed text-[#5A554C]">
                  {t.story.paragraph2}
                </p>

                <div className="pt-2">
                  <Button href="#chef-special" variant="secondary">
                    {t.story.cta}
                  </Button>
                </div>
              </div>

              <div className="sm:col-span-5">
                <div className="overflow-hidden border border-[#171614]/15 bg-[#EAE4D9]">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={storyCornerImg}
                      alt={t.story.insetImageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <p className="border-t border-[#171614]/10 bg-[#FAF8F4] px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-[#6C675E]">
                    {t.story.insetCaption}
                  </p>
                </div>
              </div>
            </div>

            {/* Three Quiet Editorial Metrics */}
            <div className="grid grid-cols-3 gap-4 border-t border-[#171614]/12 pt-6">
              {t.story.metrics.map((metric, idx) => (
                <div key={metric.label}>
                  <p
                    className={`font-serif text-3xl ${
                      idx === 2 ? 'text-[#8F6D32]' : 'text-[#171614]'
                    }`}
                  >
                    {metric.value}
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-[#6C675E]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Editorial Marquee Ribbon */}
      <div className="mt-20 border-y border-[#171614]/15 bg-[#B8924E] text-[#171614] py-3 overflow-hidden">
        <div className="animate-marquee items-center gap-8 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em]">
          {[0, 1].map((loopIndex) => (
            <div key={loopIndex} className="flex items-center gap-8 pr-8">
              {t.story.marquee.map((phrase) => (
                <span key={`${loopIndex}-${phrase}`} className="inline-flex items-center gap-8">
                  <span>{phrase}</span>
                  <span aria-hidden="true">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
