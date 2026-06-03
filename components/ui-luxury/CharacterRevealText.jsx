'use client';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { easing, duration } from '@/lib/design/tokens';

/**
 * CharacterRevealText — splits text into words/letters and reveals each with stagger.
 * Heading-grade reveal used for hero/editorial intros.
 */
export default function CharacterRevealText({ text, className, as: Tag = 'h1', delay = 0, splitBy = 'char' }) {
  const Motion = motion[Tag] || motion.h1;
  const items = splitBy === 'word' ? text.split(' ') : text.split('');

  const container = {
    initial: {},
    animate: { transition: { delayChildren: delay, staggerChildren: splitBy === 'word' ? 0.06 : 0.025 } },
  };
  const child = {
    initial: { y: '110%', opacity: 0 },
    animate: { y: '0%',  opacity: 1, transition: { duration: duration.slow, ease: easing.luxury } },
  };

  return (
    <Motion variants={container} initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.4 }} className={cn('inline-block', className)}>
      <span aria-label={text} className="inline-block">
        {items.map((c, i) => (
          <span key={i} className="inline-block overflow-hidden align-baseline" aria-hidden>
            <motion.span variants={child} className="inline-block will-change-transform">
              {c === ' ' ? '\u00A0' : c}{splitBy === 'word' && i < items.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        ))}
      </span>
    </Motion>
  );
}
