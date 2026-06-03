'use client';
import { motion } from 'framer-motion';

/** Ambient background — slow drifting radial highlights + grain. */
export default function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-espresso">
      <motion.div
        className="absolute -top-1/3 left-1/2 h-[80vmax] w-[80vmax] -translate-x-1/2 rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(213,206,163,0.16), transparent 70%)' }}
        animate={{ x: ['-10%', '10%', '-10%'], y: ['-5%', '5%', '-5%'] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-30%] right-[-20%] h-[60vmax] w-[60vmax] rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(60,42,33,0.55), transparent 70%)' }}
        animate={{ x: ['5%', '-5%', '5%'], y: ['3%', '-3%', '3%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="grain-overlay" />
      <div className="vignette" />
    </div>
  );
}
