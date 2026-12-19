import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../context/LanguageContext';
import { EXPERIENCE_PILLARS } from '../data/galleryData';

export function Experience() {
  const prefersReducedMotion = useReducedMotion();
  const { t, pick } = useLanguage();
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});

  return (
    <section
      id="experience"
      className="py-20 sm:py-28 bg-[#141311] text-[#F6F3EC] border-t border-[#B8924E]/25"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-20">
          <SectionHeading
            theme="dark"
            eyebrow={t.experience.eyebrow}
            title={t.experience.title}
            accentWord={t.experience.accentWord}
            description={t.experience.description}
          />

          <Button href="#reservation" variant="gold" className="self-start lg:self-end">
            {t.experience.cta}
          </Button>
        </div>

        {/* Alternating Asymmetric Editorial Showcases */}
        <div className="divide-y divide-[#F6F3EC]/12 border-y border-[#F6F3EC]/12">
          {EXPERIENCE_PILLARS.map((pillar, index) => {
            const isReversed = index % 2 === 1;
            const title = pick(pillar.title);
            return (
              <motion.article
                key={pillar.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-12 sm:py-16 items-center"
              >
                {/* Image Column */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="group relative overflow-hidden border border-[#F6F3EC]/15 bg-[#1F1D1A]">
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={failedImgs[pillar.id] ? pillar.fallbackImage : pillar.image}
                        alt={title}
                        loading="lazy"
                        onError={() =>
                          setFailedImgs((prev) => ({ ...prev, [pillar.id]: true }))
                        }
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>

                {/* Narrative Column */}
                <div
                  className={`lg:col-span-6 space-y-5 ${
                    isReversed ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-3xl text-[#B8924E]">
                      {pillar.number}
                    </span>
                    <span className="h-px w-10 bg-[#F6F3EC]/25" aria-hidden="true" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F6F3EC]/65">
                      {pick(pillar.subtitle)}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#F6F3EC]">
                    {title}
                  </h3>

                  <p className="text-sm sm:text-base leading-relaxed text-[#F6F3EC]/72">
                    {pick(pillar.description)}
                  </p>

                  <p className="inline-block border-l-2 border-[#B8924E] pl-3.5 text-xs uppercase tracking-[0.14em] text-[#C9A462]">
                    {pick(pillar.detail)}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
