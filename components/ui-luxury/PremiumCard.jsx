'use client';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { transitions } from '@/lib/motion/presets';

export default function PremiumCard({ children, className, eyebrow, title, caption, ...rest }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={transitions.silk}
      className={cn(
        'group relative overflow-hidden rounded-2xl',
        'bg-gradient-to-b from-bean-800/70 to-bean-900/90 backdrop-blur-xl',
        'border border-latte/10 shadow-elevated',
        'p-8 md:p-10',
        className,
      )}
      {...rest}
    >
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-latte/40 to-transparent" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-latte/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
      {title && <h3 className="font-display text-2xl md:text-3xl text-cream leading-tight mb-4">{title}</h3>}
      {caption && <p className="text-cream/65 text-[15px] leading-relaxed">{caption}</p>}
      {children}
    </motion.article>
  );
}
