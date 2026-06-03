'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/** SVG of a single coffee bean — used in the loader assembly. */
function BeanSvg({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bg" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#8C7A52" />
          <stop offset="55%" stopColor="#3C2A21" />
          <stop offset="100%" stopColor="#1A120B" />
        </radialGradient>
      </defs>
      <ellipse cx="32" cy="32" rx="22" ry="30" fill="url(#bg)" />
      <path d="M32 6 C28 22, 28 42, 32 58" stroke="#0E0905" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <ellipse cx="24" cy="18" rx="4" ry="2.4" fill="#D5CEA3" opacity="0.35" />
    </svg>
  );
}

const BRAND = 'TECHBUILDERZ';

export default function Preloader({ onDone }) {
  const [phase, setPhase] = useState(0); // 0 = beans scatter, 1 = brand reveal, 2 = exit
  const [done, setDone]   = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1100);
    const t2 = setTimeout(() => setPhase(2), 2700);
    const t3 = setTimeout(() => { setDone(true); onDone?.(); }, 3400);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  // 12 beans scattered around the brand wordmark
  const beans = Array.from({ length: 12 }).map((_, i) => {
    const angle = (i / 12) * Math.PI * 2;
    const r = 240 + (i % 3) * 60;
    return {
      x: Math.cos(angle) * r,
      y: Math.sin(angle) * r * 0.55,
      rot: (i * 31) % 360,
      delay: i * 0.06,
    };
  });

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          aria-hidden
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.83, 0, 0.17, 1] } }}
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-espresso"
        >
          {/* Slow radial ambient */}
          <motion.div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(circle at 50% 55%, rgba(213,206,163,0.18), transparent 60%)' }}
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Beans scattering */}
          <div className="absolute inset-0 flex items-center justify-center">
            {beans.map((b, i) => (
              <motion.div
                key={i}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0.2, rotate: 0 }}
                animate={
                  phase < 2
                    ? { x: b.x, y: b.y, opacity: 1, scale: 1, rotate: b.rot }
                    : { x: b.x * 1.6, y: b.y * 1.6 - 80, opacity: 0, scale: 0.4, rotate: b.rot + 90 }
                }
                transition={{ duration: 1.3, delay: b.delay, ease: [0.22, 1, 0.36, 1] }}
                className="absolute"
              >
                <BeanSvg className="w-7 h-9 drop-shadow-[0_8px_18px_rgba(0,0,0,0.6)]" />
              </motion.div>
            ))}
          </div>

          {/* Brand wordmark reveal */}
          <div className="relative z-10 flex flex-col items-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: phase >= 1 ? 0.6 : 0, y: phase >= 1 ? 0 : 10 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="eyebrow text-latte/80 mb-6"
            >
              — EST.  2025  ·  Single Origin
            </motion.p>
            <h1 className="font-display text-cream text-[clamp(2rem,8vw,6.5rem)] tracking-[0.06em] leading-none flex overflow-hidden">
              {BRAND.split('').map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ y: '110%', opacity: 0 }}
                  animate={phase >= 1 ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
                  exit={{ y: '-110%', opacity: 0, transition: { duration: 0.5, delay: i * 0.02 } }}
                  transition={{ duration: 0.85, delay: 0.05 + i * 0.045, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {ch}
                </motion.span>
              ))}
            </h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: phase >= 1 ? 1 : 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left' }}
              className="mt-8 h-px w-44 bg-gradient-to-r from-transparent via-latte to-transparent"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: phase >= 1 ? 0.7 : 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="eyebrow text-cream/60 mt-6"
            >
              EVERY BEAN HAS A STORY
            </motion.p>
          </div>

          {/* Bottom progress hint */}
          <div className="absolute bottom-10 left-0 right-0 flex justify-center">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: phase >= 2 ? '14rem' : phase >= 1 ? '8rem' : '3rem' }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
              className="h-px bg-latte/50"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
