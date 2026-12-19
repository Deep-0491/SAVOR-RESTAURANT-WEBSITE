import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import type { MenuItem } from '../types';

interface DishCardProps {
  dish: MenuItem;
  index: number;
}

export function DishCard({ dish, index }: DishCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const { t, pick } = useLanguage();
  const [imgSrc, setImgSrc] = useState(dish.image);

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(dish.priceInr);

  const isVeg = dish.dietary === 'veg';
  const dishName = pick(dish.name);
  const dishDescription = pick(dish.description);
  const dishTag = dish.tag ? pick(dish.tag) : undefined;
  const categoryLabel = t.menu.categories[dish.category];

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
      transition={{
        duration: 0.4,
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.04, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col border border-[#171614]/12 bg-[#FAF8F4] transition-colors duration-300 hover:border-[#B8924E]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE4D9]">
        <img
          src={imgSrc}
          alt={dishName}
          loading="lazy"
          onError={() => {
            if (imgSrc !== dish.fallbackImage) {
              setImgSrc(dish.fallbackImage);
            }
          }}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171614]/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {dishTag && (
          <span className="absolute top-3 left-3 bg-[#F6F3EC]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#171614] border border-[#171614]/10">
            {dishTag}
          </span>
        )}

        <span
          className="absolute top-3 right-3 inline-flex h-6 w-6 items-center justify-center bg-[#F6F3EC]/95 border border-[#171614]/15"
          title={isVeg ? t.menu.vegLabel : t.menu.nonVegLabel}
          aria-label={isVeg ? t.menu.vegLabel : t.menu.nonVegLabel}
        >
          <span
            className={`inline-flex h-3.5 w-3.5 items-center justify-center border ${
              isVeg ? 'border-[#2D6A4F]' : 'border-[#9E3B33]'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isVeg ? 'bg-[#2D6A4F]' : 'bg-[#9E3B33]'
              }`}
            />
          </span>
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8F6D32]">
              {categoryLabel}
            </span>
            <span className="font-serif text-xl font-semibold text-[#171614] tabular-nums">
              {formattedPrice}
            </span>
          </div>

          <h3 className="mt-2 font-serif text-2xl font-medium tracking-[-0.01em] text-[#171614] group-hover:text-[#8F6D32] transition-colors">
            {dishName}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#5A554C]">
            {dishDescription}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#171614]/10 pt-3.5 text-[11px] uppercase tracking-[0.14em] text-[#6C675E]">
          <span>{isVeg ? t.menu.vegLabel : t.menu.nonVegLabel}</span>
          <span>{t.menu.seasonalKitchen}</span>
        </div>
      </div>
    </motion.article>
  );
}
