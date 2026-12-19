import React from 'react';
import { ArrowUpRight, Loader2 } from 'lucide-react';

type ButtonVariant = 'primary' | 'secondary' | 'gold' | 'ghost-dark';

interface BaseProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  withArrow?: boolean;
  loading?: boolean;
  className?: string;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type EditorialButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[#171614] text-[#F6F3EC] border border-[#171614] hover:bg-[#2A2824] hover:border-[#2A2824]',
  secondary:
    'bg-[#F6F3EC] text-[#171614] border border-[#171614]/25 hover:border-[#171614] hover:bg-[#ECE6DA]',
  gold:
    'bg-[#B8924E] text-[#171614] border border-[#B8924E] hover:bg-[#C9A462] hover:border-[#C9A462]',
  'ghost-dark':
    'bg-transparent text-[#F6F3EC] border border-[#F6F3EC]/30 hover:border-[#B8924E] hover:text-[#B8924E]',
};

const arrowBoxStyles: Record<ButtonVariant, string> = {
  primary: 'bg-[#B8924E] text-[#171614]',
  secondary: 'bg-[#171614] text-[#F6F3EC]',
  gold: 'bg-[#171614] text-[#F6F3EC]',
  'ghost-dark': 'bg-[#F6F3EC]/12 text-[#F6F3EC]',
};

export function Button(props: EditorialButtonProps) {
  const {
    children,
    variant = 'primary',
    withArrow = true,
    loading = false,
    className = '',
  } = props;

  const baseClass = `group inline-flex items-center justify-between gap-3 pl-5 ${
    withArrow ? 'pr-2' : 'pr-5'
  } py-2 text-xs sm:text-sm font-medium tracking-[0.06em] uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8924E] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${variantStyles[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <span
          className={`inline-flex h-8 w-8 items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${arrowBoxStyles[variant]}`}
          aria-hidden="true"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <ArrowUpRight className="h-4 w-4" />
          )}
        </span>
      )}
    </>
  );

  if ('href' in props && props.href !== undefined) {
    const {
      href,
      variant: _v,
      withArrow: _w,
      loading: _l,
      className: _c,
      children: _ch,
      ...rest
    } = props;
    return (
      <a href={href} className={baseClass} {...rest}>
        {content}
      </a>
    );
  }

  const {
    variant: _v,
    withArrow: _w,
    loading: _l,
    className: _c,
    children: _ch,
    disabled,
    ...rest
  } = props;
  return (
    <button className={baseClass} disabled={disabled || loading} {...rest}>
      {content}
    </button>
  );
}
