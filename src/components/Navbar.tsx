import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useActiveSection, type SectionId } from '../hooks/useActiveSection';
import type { Language } from '../types';
import { Button } from './Button';

const LANG_OPTIONS: { code: Language; shortLabel: string; fullLabel: string }[] = [
  { code: 'en', shortLabel: 'EN', fullLabel: 'EN' },
  { code: 'hi', shortLabel: 'हिं', fullLabel: 'हिन्दी' },
  { code: 'mr', shortLabel: 'मरा', fullLabel: 'मराठी' },
];

export function Navbar() {
  const { activeSection, isScrolled } = useActiveSection();
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const navLinks: { label: string; href: string; sectionId: SectionId }[] = [
    { label: t.nav.home, href: '#home', sectionId: 'home' },
    { label: t.nav.story, href: '#story', sectionId: 'story' },
    { label: t.nav.menu, href: '#menu', sectionId: 'menu' },
    { label: t.nav.experience, href: '#experience', sectionId: 'experience' },
    { label: t.nav.gallery, href: '#gallery', sectionId: 'gallery' },
    { label: t.nav.contact, href: '#contact', sectionId: 'contact' },
  ];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#F6F3EC]/95 backdrop-blur-md border-b border-[#171614]/12 py-3 shadow-[0_6px_24px_rgba(23,22,20,0.04)]'
            : 'bg-[#F6F3EC]/80 backdrop-blur-sm border-b border-transparent py-4 sm:py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* SAVORÉ Wordmark */}
          <a
            href="#home"
            className="group inline-flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8924E]"
          >
            <span
              className="flex h-8 w-8 items-center justify-center border border-[#171614] bg-[#171614] text-xs font-serif font-semibold text-[#F6F3EC] transition-colors duration-300 group-hover:bg-[#B8924E] group-hover:border-[#B8924E] group-hover:text-[#171614]"
              aria-hidden="true"
            >
              S
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-sans text-base sm:text-lg font-extrabold tracking-[0.14em] text-[#171614]">
                {t.brand.name}
              </span>
              <span className="text-[9px] uppercase tracking-[0.18em] text-[#8F6D32]">
                {t.brand.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-6"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.sectionId;
              return (
                <a
                  key={link.sectionId}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative whitespace-nowrap py-1 text-xs font-medium uppercase tracking-[0.11em] transition-colors duration-200 ${
                    isActive
                      ? 'text-[#171614]'
                      : 'text-[#5A554C] hover:text-[#171614]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-x-0 -bottom-1 mx-auto h-0.5 w-full bg-[#B8924E]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Language Switcher + CTA + Mobile Trigger */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Header Language Switcher (English / हिन्दी / मराठी) */}
            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className="inline-flex items-center border border-[#171614]/20 bg-[#FAF8F4] p-0.5"
            >
              <Globe
                className="hidden sm:block ml-2 mr-1.5 h-3.5 w-3.5 text-[#8F6D32] shrink-0"
                aria-hidden="true"
              />
              {LANG_OPTIONS.map((option) => {
                const isSelected = lang === option.code;
                return (
                  <button
                    key={option.code}
                    type="button"
                    onClick={() => setLang(option.code)}
                    aria-pressed={isSelected}
                    className={`px-2 sm:px-2.5 py-1.5 text-[11px] font-semibold tracking-[0.04em] transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#171614] text-[#F6F3EC]'
                        : 'text-[#5A554C] hover:text-[#171614] hover:bg-[#ECE6DA]/70'
                    }`}
                  >
                    <span className="sm:hidden">{option.shortLabel}</span>
                    <span className="hidden sm:inline">{option.fullLabel}</span>
                  </button>
                );
              })}
            </div>

            <div className="hidden md:block">
              <Button href="#reservation" variant="primary" className="text-xs whitespace-nowrap">
                {t.nav.reserveCta}
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#171614]/20 bg-[#F6F3EC] text-[#171614] transition-colors hover:border-[#171614] xl:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#F6F3EC] pt-24 pb-8 px-6 xl:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation Links" className="flex flex-col border-t border-[#171614]/12">
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.sectionId;
                return (
                  <a
                    key={link.sectionId}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border-b border-[#171614]/12 py-4 transition-colors"
                  >
                    <span
                      className={`font-serif text-3xl ${
                        isActive ? 'text-[#8F6D32] italic' : 'text-[#171614]'
                      }`}
                    >
                      {link.label}
                    </span>
                    <span className="text-xs font-medium tracking-[0.2em] text-[#6C675E]">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="mt-8 space-y-5">
              {/* Language Switcher inside Mobile Drawer */}
              <div className="border border-[#171614]/12 bg-[#FAF8F4] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8F6D32]">
                  {t.nav.languageLabel}
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[
                    { code: 'en' as Language, label: 'English' },
                    { code: 'hi' as Language, label: 'हिन्दी' },
                    { code: 'mr' as Language, label: 'मराठी' },
                  ].map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setLang(item.code)}
                      className={`py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                        lang === item.code
                          ? 'bg-[#171614] text-[#F6F3EC] border-[#171614]'
                          : 'bg-[#F6F3EC] text-[#171614] border-[#171614]/20'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border border-[#171614]/12 bg-[#ECE6DA]/60 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F6D32]">
                  {t.nav.mobileHoursLabel}
                </p>
                <p className="mt-1 text-sm text-[#171614]">
                  {t.nav.mobileHoursValue}
                </p>
                <p className="mt-0.5 text-xs text-[#6C675E]">
                  {t.nav.mobileAddressShort}
                </p>
              </div>

              <Button
                href="#reservation"
                variant="primary"
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                {t.nav.reserveCta}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
