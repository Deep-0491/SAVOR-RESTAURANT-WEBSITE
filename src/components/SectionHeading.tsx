import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
  theme?: 'light' | 'dark';
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  accentWord,
  description,
  theme = 'light',
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const isDark = theme === 'dark';

  const alignClasses =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) {
      return title;
    }
    const parts = title.split(accentWord);
    return (
      <>
        {parts[0]}
        <span className="italic font-normal text-[#B8924E]">{accentWord}</span>
        {parts.slice(1).join(accentWord)}
      </>
    );
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col ${alignClasses} ${className}`}
    >
      <div className="mb-3 inline-flex items-center gap-3">
        <span className="h-px w-8 bg-[#B8924E]" aria-hidden="true" />
        <span
          className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${
            isDark ? 'text-[#C9A462]' : 'text-[#8F6D32]'
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={`font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.02em] leading-[1.06] ${
          isDark ? 'text-[#F6F3EC]' : 'text-[#171614]'
        }`}
      >
        {renderTitle()}
      </h2>

      {description && (
        <p
          className={`mt-4 max-w-xl text-sm sm:text-base leading-relaxed ${
            isDark ? 'text-[#F6F3EC]/72' : 'text-[#5A554C]'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
