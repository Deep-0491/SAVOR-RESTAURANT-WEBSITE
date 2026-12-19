import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Instagram, Globe, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { MenuCategory } from '../types';

interface FooterProps {
  onSelectMenuCategory?: (category: MenuCategory) => void;
}

export function Footer({ onSelectMenuCategory }: FooterProps) {
  const { t } = useLanguage();
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const quickLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.story, href: '#story' },
    { label: t.chefSpecial.title.replace('.', ''), href: '#chef-special' },
    { label: t.nav.experience, href: '#experience' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.reserveCta, href: '#reservation' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSocialClick = (platform: string) => {
    setSocialNotice(`${platform} — ${t.footer.socialNoticeSuffix}`);
    window.setTimeout(() => setSocialNotice(null), 3200);
  };

  return (
    <footer className="bg-[#141311] text-[#F6F3EC] border-t border-[#B8924E]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Top Brand + Back to Top Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-[#F6F3EC]/12 pb-12">
          <div className="max-w-lg">
            <div className="inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center border border-[#B8924E] text-sm font-serif font-semibold text-[#B8924E]">
                S
              </span>
              <div>
                <p className="font-sans text-xl font-extrabold tracking-[0.18em]">
                  {t.brand.name}
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#B8924E]">
                  {t.footer.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[#F6F3EC]/70">
              {t.footer.description}
            </p>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label={t.footer.backToTop}
            className="group inline-flex items-center gap-3 self-start md:self-auto border border-[#F6F3EC]/20 px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-[#F6F3EC]/85 transition-colors hover:border-[#B8924E] hover:text-[#B8924E] cursor-pointer"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Multi-Column Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-12 border-b border-[#F6F3EC]/12">
          {/* Quick Navigation */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B8924E]">
              {t.footer.navHeading}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm text-[#F6F3EC]/75 transition-colors hover:text-[#F6F3EC]"
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Links */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B8924E]">
              {t.footer.menuHeading}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {t.footer.menuLinks.map((item) => (
                <li key={item.category}>
                  <a
                    href="#menu"
                    onClick={() => onSelectMenuCategory?.(item.category)}
                    className="inline-flex items-center gap-1.5 text-sm text-[#F6F3EC]/75 transition-colors hover:text-[#F6F3EC]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#B8924E]/80" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B8924E]">
              {t.footer.hoursHeading}
            </h3>
            <dl className="mt-4 space-y-3 text-sm text-[#F6F3EC]/75">
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[#F6F3EC]/45">
                  {t.footer.hoursTueThuLabel}
                </dt>
                <dd className="mt-0.5">{t.footer.hoursTueThuValue}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[#F6F3EC]/45">
                  {t.footer.hoursFriSunLabel}
                </dt>
                <dd className="mt-0.5">{t.footer.hoursFriSunValue}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[#F6F3EC]/45">
                  {t.footer.hoursMonLabel}
                </dt>
                <dd className="mt-0.5 text-[#B8924E]">{t.footer.hoursMonValue}</dd>
              </div>
            </dl>
          </div>

          {/* Contact Placeholders & Social */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B8924E]">
              {t.footer.contactHeading}
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#F6F3EC]/75">
              <p>{t.footer.address}</p>
              <p>{t.footer.phone}</p>
              <p>{t.footer.email}</p>
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleSocialClick('Instagram @savore.concept')}
                aria-label="Instagram placeholder link"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F6F3EC]/20 text-[#F6F3EC]/80 transition-colors hover:border-[#B8924E] hover:text-[#B8924E] cursor-pointer"
              >
                <Instagram className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleSocialClick('DeepVerse Portfolio Showcase')}
                aria-label="DeepVerse website placeholder link"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F6F3EC]/20 text-[#F6F3EC]/80 transition-colors hover:border-[#B8924E] hover:text-[#B8924E] cursor-pointer"
              >
                <Globe className="h-4 w-4" />
              </button>
              <a
                href="#reservation"
                aria-label={t.nav.reserveCta}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F6F3EC]/20 text-[#F6F3EC]/80 transition-colors hover:border-[#B8924E] hover:text-[#B8924E]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
            {socialNotice && (
              <p className="mt-2.5 text-xs text-[#C9A462]" role="status">
                {socialNotice}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F6F3EC]/50">
          <p>{t.footer.copyright}</p>
          <p className="tracking-[0.06em] uppercase text-[#F6F3EC]/65">
            {t.footer.creditPrefix} <span className="text-[#B8924E]">DeepVerse</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
