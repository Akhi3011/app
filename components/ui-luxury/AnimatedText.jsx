'use client';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { fadeUp, viewportOnce } from '@/lib/motion/presets';

export default function AnimatedText({ children, className, as: Tag = 'p', ...rest }) {
  const Motion = motion[Tag] || motion.p;
  return (
    <Motion
      initial={fadeUp.initial}
      whileInView={fadeUp.animate}
      viewport={viewportOnce}
      transition={fadeUp.transition}
      className={cn(className)}
      {...rest}
    >
      {children}
    </Motion>
  );
}
