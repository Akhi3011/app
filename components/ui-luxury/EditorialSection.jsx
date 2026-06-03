'use client';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { fadeUp, viewportOnce } from '@/lib/motion/presets';

/**
 * EditorialSection — opinionated wrapper for magazine-style page sections.
 * Includes generous vertical rhythm, a hairline divider, and reveal-on-scroll.
 */
export default function EditorialSection({ id, eyebrow, title, lede, children, className, divider = true }) {
  return (
    <section id={id} className={cn('relative py-section', className)}>
      <div className="editorial-container">
        {divider && <div className="hairline mb-16 md:mb-24" />}
        <motion.header
          initial={fadeUp.initial}
          whileInView={fadeUp.animate}
          viewport={viewportOnce}
          transition={fadeUp.transition}
          className="max-w-3xl mb-16 md:mb-24"
        >
          {eyebrow && <p className="eyebrow mb-6">{eyebrow}</p>}
          {title && (
            <h2 className="font-display text-display md:text-heading lg:text-display tracking-tight text-cream text-balance">
              {title}
            </h2>
          )}
          {lede && <p className="mt-8 text-body-lg text-cream/65 max-w-2xl text-pretty">{lede}</p>}
        </motion.header>
        {children}
      </div>
    </section>
  );
}
