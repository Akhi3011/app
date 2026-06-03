'use client';
import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const sizes = {
  sm: 'h-10 px-5 text-[12px] tracking-[0.22em]',
  md: 'h-12 px-7 text-[12.5px] tracking-[0.26em]',
  lg: 'h-14 px-9 text-[13px] tracking-[0.3em]',
};

const variants = {
  primary:
    'bg-cream text-espresso hover:bg-latte hover:text-espresso',
  outline:
    'bg-transparent text-cream border border-latte/40 hover:border-latte hover:text-latte',
  ghost:
    'bg-transparent text-cream/80 hover:text-cream',
};

const LuxuryButton = forwardRef(function LuxuryButton(
  { children, className, variant = 'primary', size = 'md', as: Tag = 'button', ...rest },
  ref,
) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.985 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="inline-block"
    >
      <Tag
        ref={ref}
        className={cn(
          'group relative inline-flex items-center justify-center gap-3',
          'rounded-full font-sans uppercase font-medium',
          'transition-colors duration-500 ease-[cubic-bezier(.22,1,.36,1)]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-latte focus-visible:ring-offset-2 focus-visible:ring-offset-espresso',
          sizes[size],
          variants[variant],
          className,
        )}
        {...rest}
      >
        <span className="relative z-10 flex items-center gap-3">{children}</span>
        <span className="pointer-events-none absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              style={{ boxShadow: '0 0 0 1px rgba(213,206,163,.4), 0 12px 36px rgba(213,206,163,.18)' }} />
      </Tag>
    </motion.div>
  );
});

export default LuxuryButton;
