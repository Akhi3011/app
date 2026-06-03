'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';
import { MagneticButton, LuxuryButton } from '@/components/ui-luxury';
import { Coffee, Volume2, VolumeX } from 'lucide-react';
import Hero from '@/components/sections/Hero';
import StoryJourney from '@/components/sections/StoryJourney';
import Outro from '@/components/sections/Outro';

// Client-only effects — loaded after first paint to keep TTI low
const Preloader  = dynamic(() => import('@/components/effects/Preloader'),  { ssr: false });
const BeanCursor = dynamic(() => import('@/components/effects/BeanCursor'), { ssr: false });

function Nav({ onSoundToggle, sound }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="editorial-container flex h-20 items-center justify-between">
        <motion.a
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.6, ease: [0.22, 1, 0.36, 1] }}
          href="#"
          className="flex items-center gap-3 group"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-latte/40 text-latte group-hover:bg-latte/10 transition-colors">
            <Coffee size={13} />
          </span>
          <span className="font-display text-[15px] tracking-[0.42em] uppercase text-cream">Techbuilderz</span>
        </motion.a>
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.7, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[0.32em] text-cream/60"
        >
          <a className="hover:text-cream transition-colors" href="#story">The Journey</a>
          <a className="hover:text-cream transition-colors" href="#story">Origins</a>
          <a className="hover:text-cream transition-colors" href="#story">Atelier</a>
          <a className="hover:text-cream transition-colors" href="#outro">Reserve</a>
        </motion.nav>
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-4"
        >
          <button
            onClick={onSoundToggle}
            aria-label="Toggle ambient sound"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-latte/30 text-latte/80 hover:bg-latte/10 transition-colors"
          >
            {sound ? <Volume2 size={13} /> : <VolumeX size={13} />}
          </button>
          <MagneticButton>
            <LuxuryButton size="sm" variant="outline">Reserve</LuxuryButton>
          </MagneticButton>
        </motion.div>
      </div>
    </header>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    if (!loading) {
      document.documentElement.style.overflow = '';
      // small scroll nudge to wake up ScrollTrigger / Lenis once loader exits
      window.scrollTo({ top: 0 });
    } else {
      document.documentElement.style.overflow = 'hidden';
    }
  }, [loading]);

  return (
    <>
      <AnimatePresence>
        {loading && <Preloader onDone={() => setLoading(false)} />}
      </AnimatePresence>

      <BeanCursor />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <Nav onSoundToggle={() => setSound((s) => !s)} sound={sound} />
        <Hero />
        <section id="story"><StoryJourney /></section>
        <section id="outro"><Outro /></section>
      </motion.main>
    </>
  );
}

export default App;
