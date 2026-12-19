import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../context/LanguageContext';
import { GALLERY_ITEMS } from '../data/galleryData';

const GRID_SPAN_CLASSES = [
  'lg:col-span-7 aspect-[16/10]',
  'lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:h-full',
  'lg:col-span-4 aspect-[4/3]',
  'lg:col-span-4 aspect-[4/3]',
  'lg:col-span-4 aspect-[4/3]',
  'lg:col-span-12 aspect-[16/8]',
];

export function Gallery() {
  const prefersReducedMotion = useReducedMotion();
  const { t, pick } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#F6F3EC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeading
            eyebrow={t.gallery.eyebrow}
            title={t.gallery.title}
            accentWord={t.gallery.accentWord}
            description={t.gallery.description}
          />

          <p className="text-xs uppercase tracking-[0.16em] text-[#6C675E]">
            {t.gallery.countNote}
          </p>
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
          {GALLERY_ITEMS.map((item, idx) => {
            const spanClass = GRID_SPAN_CLASSES[idx] ?? 'lg:col-span-4 aspect-[4/3]';
            const title = pick(item.title);
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                aria-label={title}
                className={`group relative overflow-hidden border border-[#171614]/15 bg-[#EAE4D9] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8924E] ${spanClass}`}
              >
                <img
                  src={failedImgs[item.id] ? item.fallbackImage : item.image}
                  alt={title}
                  loading="lazy"
                  onError={() =>
                    setFailedImgs((prev) => ({ ...prev, [item.id]: true }))
                  }
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#141311]/82 via-[#141311]/15 to-transparent opacity-80 sm:opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-[#F6F3EC] sm:translate-y-2 sm:opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C9A462]">
                      {pick(item.category)}
                    </span>
                    <h3 className="mt-1 font-serif text-xl sm:text-2xl">
                      {title}
                    </h3>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#F6F3EC]/30 bg-[#171614]/70 text-[#F6F3EC]">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={(next) => setActiveIndex(next)}
      />
    </section>
  );
}
