'use client';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { fadeIn, viewportOnce } from '@/lib/motion/presets';

export default function FadeInText({ children, className, delay = 0, as: Tag = 'p' }) {
  const Motion = motion[Tag] || motion.p;
  return (
    <Motion
      initial={fadeIn.initial}
      whileInView={fadeIn.animate}
      viewport={viewportOnce}
      transition={{ ...fadeIn.transition, delay }}
      className={cn(className)}
    >
      {children}
    </Motion>
  );
}
