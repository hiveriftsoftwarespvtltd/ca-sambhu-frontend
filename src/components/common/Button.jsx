import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/format';

const VARIANT_CLASSES = {
  primary:
    'bg-[#F4761C] text-white font-semibold hover:bg-[#E0650E] shadow-sm',
  navy: 'bg-[#0E2A5E] text-white font-semibold hover:bg-[#071A3E] shadow-sm',
  secondary:
    'bg-[#F0F5FC] text-[#0E2A5E] font-semibold hover:bg-[#E2EBF6] border border-[#D0D9E8]',
  outline:
    'border border-[#0E2A5E] text-[#0E2A5E] font-semibold hover:bg-[#0E2A5E] hover:text-white',
  outlineLight:
    'border border-white/60 text-white font-semibold hover:bg-white hover:text-[#0E2A5E]',
  ghost: 'text-[#0E2A5E] font-semibold hover:bg-[#F0F5FC]',
  danger: 'bg-[#DC2626] text-white font-semibold hover:bg-[#B91C1C]',
};

const SIZE_CLASSES = {
  sm: 'min-h-[38px] px-3.5 py-2 text-sm rounded-lg',
  md: 'min-h-[44px] px-5 py-2.5 text-[15px] rounded-[10px]',
  lg: 'min-h-[50px] px-7 py-3 text-base rounded-[10px]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  isLoading = false,
  disabled = false,
  to,
  href,
  children,
  type = 'button',
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap',
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className,
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled || isLoading} className={classes} {...props}>
      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
      {children}
    </button>
  );
}
