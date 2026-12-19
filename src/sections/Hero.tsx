import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import heroInteriorImg from '../assets/hero-interior.jpg';
import { Button } from '../components/Button';
import { useLanguage } from '../context/LanguageContext';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { lang, t } = useLanguage();

  return (
    <section
      id="home"
      className="relative pt-24 sm:pt-28 pb-12 sm:pb-16 bg-[#F6F3EC] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Meta Strap */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-2 border-b border-[#171614]/14 pb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#6C675E]"
        >
          <span>{t.hero.strapLeft}</span>
          <span className="text-[#8F6D32]">{t.hero.strapRight}</span>
        </motion.div>

        {/* Oversized Editorial Wordmark */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-4 sm:mt-6 select-none"
        >
          <p
            aria-hidden="true"
            className={`font-sans font-extrabold uppercase text-[#171614] text-center sm:text-left ${
              lang === 'en'
                ? 'tracking-[-0.045em] leading-[0.86] text-[clamp(3.6rem,16.5vw,13.25rem)]'
                : 'tracking-[-0.015em] leading-[1.05] text-[clamp(3.4rem,14.5vw,11rem)] py-1'
            }`}
          >
            {t.brand.heroWordmark}
          </p>

          {/* Tilted editorial badge accent */}
          <a
            href="#reservation"
            aria-label={t.hero.badge}
            className="hidden sm:inline-flex items-center gap-2 bg-[#B8924E] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171614] shadow-sm transition-transform duration-300 hover:scale-105 -rotate-8 absolute right-[6%] md:right-[12%] top-[46%]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#171614]" />
            {t.hero.badge}
          </a>
        </motion.div>

        {/* Asymmetric Editorial Intro & CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end"
        >
          <div className="lg:col-span-7">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.02em] leading-[1.12] text-[#171614]">
              {t.hero.headingPrefix}
              <span className="italic text-[#8F6D32]">{t.hero.headingAccent}</span>
              {t.hero.headingSuffix}
            </h1>
            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#5A554C]">
              {t.hero.description}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap sm:flex-nowrap items-center lg:justify-end gap-3">
            <Button href="#reservation" variant="primary" className="w-full sm:w-auto">
              {t.hero.primaryCta}
            </Button>
            <Button href="#menu" variant="secondary" className="w-full sm:w-auto">
              {t.hero.secondaryCta}
            </Button>
          </div>
        </motion.div>

        {/* Cinematic Architectural Interior Frame */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 sm:mt-10 relative border border-[#171614]/15 bg-[#EAE4D9]"
        >
          <div className="relative aspect-[16/10] sm:aspect-[16/8.2] w-full overflow-hidden">
            <img
              src={heroInteriorImg}
              alt={t.hero.imageAlt}
              className="h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171614]/45 via-transparent to-transparent" />

            {/* Subtle Corner Editorial Caption */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between gap-4 text-[#F6F3EC]">
              <div className="hidden sm:block">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#F6F3EC]/75">
                  {t.hero.roomLabel}
                </p>
                <p className="font-serif text-lg sm:text-xl text-[#F6F3EC]">
                  {t.hero.roomCaption}
                </p>
              </div>

              <a
                href="#story"
                className="ml-auto inline-flex items-center gap-2 bg-[#171614]/80 backdrop-blur-sm border border-[#F6F3EC]/20 px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] text-[#F6F3EC] transition-colors hover:border-[#B8924E] hover:text-[#B8924E]"
              >
                <span>{t.hero.scrollCta}</span>
                <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Crisp Geometric Architectural Trim Bar */}
          <div className="h-4 w-full editorial-checker border-t border-[#171614]/20" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}
