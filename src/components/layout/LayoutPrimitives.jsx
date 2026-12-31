import { cn } from '@/utils/format';

export function Container({ children, className }) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 xl:px-12',
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Section({ children, className, id, tone = 'default' }) {
  const tones = {
    default: 'bg-[#F8FBFF]',
    white: 'bg-white',
    soft: 'bg-[#F0F5FC]',
    navy: 'bg-[#0E2A5E] text-white',
    darkNavy: 'bg-[#071A3E] text-white',
  };

  return (
    <section
      id={id}
      className={cn(
        'py-12 md:py-16 lg:py-20 scroll-mt-24',
        tones[tone] || tones.default,
        className,
      )}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  className,
}) {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl';
  return (
    <div className={cn(alignment, 'mb-10 md:mb-12', className)}>
      {eyebrow ? (
        <p
          className={cn(
            'mb-2.5 text-xs font-bold uppercase tracking-[0.14em]',
            light ? 'text-[#FF944D]' : 'text-[#F4761C]',
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 className={cn('heading-h2', light ? 'text-white' : 'text-[#0E2A5E]')}>{title}</h2>
      {description ? (
        <p
          className={cn(
            'mt-3 text-base md:text-[17px] leading-relaxed',
            light ? 'text-slate-200' : 'text-[#3D5080]',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
