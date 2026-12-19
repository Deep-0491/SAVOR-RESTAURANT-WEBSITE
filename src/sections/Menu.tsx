import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { DishCard } from '../components/DishCard';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../context/LanguageContext';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import type { MenuCategory } from '../types';

interface MenuProps {
  activeCategory: MenuCategory;
  onCategoryChange: (category: MenuCategory) => void;
}

export function Menu({ activeCategory, onCategoryChange }: MenuProps) {
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();

  const filteredItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const getCountForCategory = (cat: MenuCategory) =>
    cat === 'All'
      ? MENU_ITEMS.length
      : MENU_ITEMS.filter((item) => item.category === cat).length;

  return (
    <section id="menu" className="py-20 sm:py-28 bg-[#F6F3EC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 sm:mb-14">
          <SectionHeading
            eyebrow={t.menu.eyebrow}
            title={t.menu.title}
            accentWord={t.menu.accentWord}
            description={t.menu.description}
          />

          {/* Dietary Legend */}
          <div className="flex items-center gap-5 self-start lg:self-end border border-[#171614]/12 bg-[#FAF8F4] px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] text-[#5A554C]">
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex h-3.5 w-3.5 items-center justify-center border border-[#2D6A4F]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2D6A4F]" />
              </span>
              {t.menu.vegLabel}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex h-3.5 w-3.5 items-center justify-center border border-[#9E3B33]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9E3B33]" />
              </span>
              {t.menu.nonVegLabel}
            </span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.menu.eyebrow}
          className="flex flex-wrap items-center gap-2 border-y border-[#171614]/12 py-4 mb-10 sm:mb-12"
        >
          {MENU_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            const count = getCountForCategory(category);
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onCategoryChange(category)}
                className={`relative px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-200 cursor-pointer ${
                  isSelected
                    ? 'text-[#F6F3EC]'
                    : 'text-[#5A554C] hover:text-[#171614] hover:bg-[#ECE6DA]/60'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="menu-category-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 360, damping: 32 }
                    }
                    className="absolute inset-0 bg-[#171614]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span>{t.menu.categories[category]}</span>
                  <span
                    className={`text-[10px] ${
                      isSelected ? 'text-[#B8924E]' : 'text-[#6C675E]'
                    }`}
                  >
                    ({count})
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Filtered Dish Grid */}
        <motion.div
          layout={!prefersReducedMotion}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((dish, idx) => (
              <DishCard key={dish.id} dish={dish} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-10 border-t border-[#171614]/10 pt-5 text-xs text-[#6C675E]">
          {t.menu.footnote}
        </p>
      </div>
    </section>
  );
}
