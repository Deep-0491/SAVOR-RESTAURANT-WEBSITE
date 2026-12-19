import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../context/LanguageContext';
import { CHEF_SPECIALS } from '../data/menuData';

export function ChefSpecial() {
  const prefersReducedMotion = useReducedMotion();
  const { t, pick } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeDish = CHEF_SPECIALS[selectedIndex];
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(activeDish.priceInr);

  return (
    <section
      id="chef-special"
      className="py-20 sm:py-28 bg-[#FAF8F4] border-t border-[#171614]/12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeading
            eyebrow={t.chefSpecial.eyebrow}
            title={t.chefSpecial.title}
            accentWord={t.chefSpecial.accentWord}
            description={t.chefSpecial.description}
          />

          <Button href="#reservation" variant="secondary" className="self-start md:self-auto">
            {t.chefSpecial.cta}
          </Button>
        </div>

        {/* Interactive Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Featured Dish Visual & Storytelling Card */}
          <div className="lg:col-span-5">
            <div className="border border-[#171614]/15 bg-[#F6F3EC]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE4D9]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeDish.id}
                    src={
                      failedImages[activeDish.id]
                        ? activeDish.fallbackImage
                        : activeDish.image
                    }
                    alt={pick(activeDish.name)}
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [activeDish.id]: true,
                      }))
                    }
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover object-center"
                  />
                </AnimatePresence>

                <span className="absolute top-4 left-4 bg-[#171614]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F6F3EC]">
                  {pick(activeDish.course)}
                </span>
              </div>

              <div className="p-6 sm:p-7 space-y-4">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#171614]/12 pb-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8F6D32]">
                    {pick(activeDish.subtitle)}
                  </span>
                  <span className="font-serif text-2xl font-semibold text-[#171614]">
                    {formattedPrice}
                  </span>
                </div>

                <h3 className="font-serif text-3xl text-[#171614]">
                  {pick(activeDish.name)}
                </h3>

                <p className="text-sm leading-relaxed text-[#5A554C]">
                  {pick(activeDish.story)}
                </p>

                <div className="flex items-center gap-2 pt-2 text-xs font-medium text-[#8F6D32]">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span>{pick(activeDish.pairing)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Course Selector List */}
          <div className="lg:col-span-7 divide-y divide-[#171614]/15 border-y border-[#171614]/15">
            {CHEF_SPECIALS.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              const itemPrice = new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR',
                maximumFractionDigits: 0,
              }).format(item.priceInr);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  aria-pressed={isSelected}
                  className={`group w-full text-left py-6 sm:py-7 px-3 sm:px-5 transition-colors duration-200 cursor-pointer ${
                    isSelected ? 'bg-[#ECE6DA]/70' : 'hover:bg-[#ECE6DA]/35'
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                    <div className="sm:col-span-5">
                      <div className="flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8F6D32]">
                        <span>{pick(item.course)}</span>
                        <span>•</span>
                        <span>
                          {item.dietary === 'veg'
                            ? t.chefSpecial.vegShort
                            : t.chefSpecial.nonVegShort}
                        </span>
                      </div>
                      <h3
                        className={`mt-1.5 font-serif text-2xl sm:text-[1.7rem] leading-snug transition-colors ${
                          isSelected
                            ? 'text-[#171614]'
                            : 'text-[#171614]/85 group-hover:text-[#171614]'
                        }`}
                      >
                        {pick(item.name)}
                      </h3>
                      <p className="mt-1 font-serif text-lg font-semibold text-[#8F6D32]">
                        {itemPrice}
                      </p>
                    </div>

                    <div className="sm:col-span-6">
                      <p className="text-sm leading-relaxed text-[#5A554C]">
                        {pick(item.description)}
                      </p>
                    </div>

                    <div className="sm:col-span-1 flex sm:justify-end">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center border transition-colors ${
                          isSelected
                            ? 'border-[#171614] bg-[#171614] text-[#F6F3EC]'
                            : 'border-[#171614]/20 text-[#171614] group-hover:border-[#171614]'
                        }`}
                        aria-hidden="true"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
