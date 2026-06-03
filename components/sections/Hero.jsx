'use client';
import dynamic from 'next/dynamic';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { CharacterRevealText, MagneticButton, LuxuryButton } from '@/components/ui-luxury';
import { ArrowDown, Play } from 'lucide-react';

const HeroScene = dynamic(() => import('@/components/three/HeroScene'), {
  ssr: false,
  loading: () => <div className="absolute inset-0" />,
});

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const titleY  = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const titleO  = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const blurO   = useTransform(scrollYProgress, [0, 1], [0, 8]);

  return (
    <section ref={ref} className="relative h-[160vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Ambient gradient bg */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0" style={{ background: 'radial-gradient(120% 80% at 50% 35%, rgba(213,206,163,0.10), rgba(26,18,11,1) 65%)' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(60% 40% at 80% 80%, rgba(60,42,33,0.7), transparent 60%)' }} />
          <div className="absolute inset-0 bg-noise opacity-[0.06] mix-blend-overlay" />
        </div>

        {/* 3D Coffee Cup canvas — fills full hero */}
        <div className="absolute inset-0">
          <HeroScene />
        </div>

        {/* Text overlay */}
        <motion.div
          style={{ y: titleY, opacity: titleO, filter: useTransform(blurO, (v) => `blur(${v}px)`) }}
          className="relative z-10 h-full flex flex-col justify-between editorial-container pt-28 md:pt-32 pb-12"
        >
          {/* Top eyebrow row */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-between text-cream/55"
          >
            <p className="eyebrow">— N° 001 · The Origin Series</p>
            <p className="eyebrow hidden md:block">Volume I · Single Origin</p>
            <p className="eyebrow">2025</p>
          </motion.div>

          {/* Center stage — leave room for 3D cup */}
          <div className="relative grid grid-cols-12 gap-6 items-end">
            <div className="col-span-12 md:col-span-7">
              <h1 className="font-display text-cream leading-[0.9] tracking-tight">
                <span className="block text-[clamp(3rem,9vw,9.5rem)]">
                  <CharacterRevealText as="span" text="Every Bean" splitBy="word" />
                </span>
                <span className="block text-[clamp(3rem,9vw,9.5rem)] italic text-latte">
                  <CharacterRevealText as="span" text="Has A Story." splitBy="word" delay={0.35} />
                </span>
              </h1>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
              className="col-span-12 md:col-span-4 md:col-start-9"
            >
              <p className="text-cream/70 text-[15px] md:text-[17px] leading-relaxed max-w-sm text-pretty">
                We don&apos;t serve coffee. We craft experiences — sourced from
                <span className="text-latte"> three continents</span>, roasted in micro-batches,
                composed like couture.
              </p>
            </motion.div>
          </div>

          {/* Bottom row — CTAs + scroll cue */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between"
          >
            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton>
                <LuxuryButton size="lg" variant="primary">
                  Begin The Journey <ArrowDown size={14} />
                </LuxuryButton>
              </MagneticButton>
              <MagneticButton strength={0.22}>
                <LuxuryButton size="lg" variant="ghost">
                  <Play size={12} className="fill-cream" /> Watch The Ritual
                </LuxuryButton>
              </MagneticButton>
            </div>
            <div className="flex items-center gap-6 text-cream/50">
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                className="h-12 w-px bg-gradient-to-b from-latte/70 to-transparent"
              />
              <p className="eyebrow">Scroll to enter the ritual</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
