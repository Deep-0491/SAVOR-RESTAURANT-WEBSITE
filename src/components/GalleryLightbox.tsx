import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { GalleryItem } from '../types';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const { t, pick } = useLanguage();
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && currentItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={pick(currentItem.title)}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#11100E]/92 p-4 sm:p-8 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-5xl flex-col bg-[#171614] border border-[#F6F3EC]/15 text-[#F6F3EC]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-[#F6F3EC]/12 px-5 py-3.5">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em]">
                <span className="text-[#B8924E]">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
                <span className="text-[#F6F3EC]/35">•</span>
                <span className="text-[#F6F3EC]/75">{pick(currentItem.category)}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.gallery.closeAria}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F6F3EC]/20 text-[#F6F3EC] transition-colors hover:border-[#B8924E] hover:text-[#B8924E] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative flex aspect-[16/10] max-h-[70vh] w-full items-center justify-center overflow-hidden bg-[#0E0D0C]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentItem.id}
                  src={
                    failedSrcs[currentItem.id]
                      ? currentItem.fallbackImage
                      : currentItem.image
                  }
                  alt={pick(currentItem.title)}
                  onError={() =>
                    setFailedSrcs((prev) => ({ ...prev, [currentItem.id]: true }))
                  }
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-contain"
                />
              </AnimatePresence>

              <button
                type="button"
                onClick={() =>
                  onNavigate((activeIndex - 1 + items.length) % items.length)
                }
                aria-label={t.gallery.prevAria}
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-[#F6F3EC]/25 bg-[#171614]/80 text-[#F6F3EC] transition-colors hover:border-[#B8924E] hover:bg-[#B8924E] hover:text-[#171614] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                aria-label={t.gallery.nextAria}
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-[#F6F3EC]/25 bg-[#171614]/80 text-[#F6F3EC] transition-colors hover:border-[#B8924E] hover:bg-[#B8924E] hover:text-[#171614] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[#F6F3EC]/12 px-5 py-4">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl text-[#F6F3EC]">
                  {pick(currentItem.title)}
                </h3>
                <p className="text-xs sm:text-sm text-[#F6F3EC]/65">
                  {pick(currentItem.caption)}
                </p>
              </div>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#F6F3EC]/45">
                {t.gallery.escHint}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
