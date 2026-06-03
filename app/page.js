'use client';

import {
  MagneticButton,
  LuxuryButton,
  PremiumCard,
  TiltCard,
  EditorialSection,
  AnimatedText,
  FadeInText,
  CharacterRevealText,
  LuxuryDivider,
} from '@/components/ui-luxury';
import CanvasFoundation from '@/three/CanvasFoundation';
import { ArrowUpRight, Coffee, Sparkles, Compass } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAdaptiveQuality } from '@/hooks/use-adaptive-quality';
import { fadeUp, viewportOnce, transitions } from '@/lib/motion/presets';

function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-30">
      <div className="editorial-container flex h-20 items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-latte/40 text-latte">
            <Coffee size={14} />
          </span>
          <span className="font-display text-[15px] tracking-[0.42em] uppercase text-cream">Techbuilderz</span>
        </a>
        <nav className="hidden md:flex items-center gap-10 text-[12px] uppercase tracking-[0.32em] text-cream/70">
          <a className="hover:text-cream transition-colors" href="#system">System</a>
          <a className="hover:text-cream transition-colors" href="#components">Components</a>
          <a className="hover:text-cream transition-colors" href="#motion">Motion</a>
          <a className="hover:text-cream transition-colors" href="#performance">Performance</a>
        </nav>
        <MagneticButton>
          <LuxuryButton size="sm" variant="outline">Reserve</LuxuryButton>
        </MagneticButton>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[100svh] pt-32 md:pt-40 overflow-hidden">
      <div className="editorial-container relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transitions.silk, delay: 0.2 }}
          className="eyebrow mb-8"
        >
          — Phase 01  &middot;  Foundation
        </motion.p>

        <h1 className="font-display text-display-lg md:text-display-xl leading-[0.92] tracking-tight text-cream text-balance">
          <CharacterRevealText as="span" text="Every Bean" splitBy="word" />
          <br />
          <span className="italic text-latte">
            <CharacterRevealText as="span" text="Has A Story." splitBy="word" delay={0.25} />
          </span>
        </h1>

        <FadeInText
          delay={0.9}
          className="mt-10 max-w-xl text-body-lg text-cream/65 text-pretty"
        >
          A cinematic, sensory journey through the world of single-origin coffee.
          Built in the spirit of Apple, Tesla, Porsche, and Louis Vuitton.
        </FadeInText>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transitions.luxury, delay: 1.2 }}
          className="mt-12 flex flex-wrap items-center gap-5"
        >
          <MagneticButton>
            <LuxuryButton variant="primary">
              Begin The Journey <ArrowUpRight size={16} />
            </LuxuryButton>
          </MagneticButton>
          <MagneticButton strength={0.25}>
            <LuxuryButton variant="ghost">View Design System</LuxuryButton>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Three.js foundation artifact */}
      <div className="pointer-events-none absolute right-[-8%] top-1/4 hidden lg:block h-[60vh] w-[55vw]">
        <CanvasFoundation />
      </div>

      <div className="absolute inset-x-0 bottom-10 z-10">
        <div className="editorial-container flex items-end justify-between text-[11px] uppercase tracking-[0.32em] text-cream/40">
          <span>EST. 2025</span>
          <span>Scroll to explore</span>
          <span>N 40° · W 74°</span>
        </div>
      </div>
    </section>
  );
}

function DesignSystemSection() {
  const swatches = [
    { name: 'Espresso', hex: '#1A120B', token: '--espresso', tw: 'bg-espresso' },
    { name: 'Mocha',    hex: '#3C2A21', token: '--mocha',    tw: 'bg-mocha' },
    { name: 'Latte',    hex: '#D5CEA3', token: '--latte',    tw: 'bg-latte' },
    { name: 'Cream',    hex: '#FFF8EA', token: '--cream',    tw: 'bg-cream' },
  ];
  const typeSpec = [
    { label: 'Display XL', cls: 'text-display-xl', sample: 'Aa' },
    { label: 'Display LG', cls: 'text-display-lg', sample: 'Bean' },
    { label: 'Heading',    cls: 'text-heading',    sample: 'Origin' },
    { label: 'Body',       cls: 'text-body-lg',    sample: 'Crafted in small batches across three continents.' },
    { label: 'Eyebrow',    cls: 'eyebrow',         sample: '— Sourcing · 02' },
  ];

  return (
    <EditorialSection
      id="system"
      eyebrow="— 01 · Design System"
      title="The tokens behind every gesture, color, and curve."
      lede="A single source of truth. CSS variables feed Tailwind, motion presets, and Three.js shaders. Nothing is improvised."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {swatches.map((s, i) => (
          <motion.div
            key={s.name}
            initial={fadeUp.initial}
            whileInView={fadeUp.animate}
            viewport={viewportOnce}
            transition={{ ...fadeUp.transition, delay: i * 0.05 }}
            className="group relative overflow-hidden rounded-2xl border border-latte/10 bg-bean-900/50 p-6 flex items-center gap-6"
          >
            <div className={`h-24 w-24 rounded-xl ${s.tw} shadow-elevated ring-1 ring-latte/15`} />
            <div className="flex-1">
              <p className="eyebrow text-latte/80">{s.token}</p>
              <h4 className="font-display text-2xl text-cream mt-2">{s.name}</h4>
              <p className="font-mono text-[12px] text-cream/55 mt-1">{s.hex}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <LuxuryDivider label="Typography" className="my-24" />

      <div className="space-y-10">
        {typeSpec.map((t, i) => (
          <motion.div
            key={t.label}
            initial={fadeUp.initial}
            whileInView={fadeUp.animate}
            viewport={viewportOnce}
            transition={{ ...fadeUp.transition, delay: i * 0.05 }}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-latte/10 pb-8"
          >
            <p className="eyebrow text-cream/40 md:w-32">{t.label}</p>
            <p className={`${t.cls} font-display text-cream flex-1`}>{t.sample}</p>
          </motion.div>
        ))}
      </div>
    </EditorialSection>
  );
}

function ComponentsSection() {
  return (
    <EditorialSection
      id="components"
      eyebrow="— 02 · Component Library"
      title="Reusable primitives, tuned for cinema."
      lede="Magnetic buttons, tilted cards, character-reveal headings. Each component carries its own motion, accessibility, and elevation rules."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <TiltCard>
          <PremiumCard
            eyebrow="— Component"
            title="Magnetic Button"
            caption="A cursor-attracted CTA with spring-damped hover travel. Built for hero moments."
          >
            <div className="mt-8">
              <MagneticButton>
                <LuxuryButton variant="primary" size="md">Try It <ArrowUpRight size={14} /></LuxuryButton>
              </MagneticButton>
            </div>
          </PremiumCard>
        </TiltCard>

        <TiltCard>
          <PremiumCard
            eyebrow="— Component"
            title="Tilt Card"
            caption="3D perspective tilt driven by motion values. Tasteful, never carnival."
          >
            <div className="mt-8 flex items-center gap-3 text-latte">
              <Sparkles size={16} /> <span className="eyebrow">Hover to feel it</span>
            </div>
          </PremiumCard>
        </TiltCard>

        <TiltCard>
          <PremiumCard
            eyebrow="— Component"
            title="Premium Card"
            caption="Editorial container with hairline edge, ambient glow, and silk easing."
          >
            <div className="mt-8 flex items-center gap-3 text-latte">
              <Compass size={16} /> <span className="eyebrow">Editorial-grade</span>
            </div>
          </PremiumCard>
        </TiltCard>
      </div>
    </EditorialSection>
  );
}

function MotionSection() {
  const tokens = [
    { name: 'Luxury',  curve: '0.65, 0.05, 0.36, 1',  use: 'Reveals & section entries' },
    { name: 'Silk',    curve: '0.22, 1, 0.36, 1',     use: 'Hover micro-interactions' },
    { name: 'Cinema',  curve: '0.83, 0, 0.17, 1',     use: 'Pinned timelines, camera moves' },
    { name: 'Porsche', curve: '0.6, 0.01, 0, 1',      use: 'Mechanical, decisive actions' },
    { name: 'Apple',   curve: '0.16, 1, 0.3, 1',      use: 'UI affordances & page-trans' },
  ];
  return (
    <EditorialSection
      id="motion"
      eyebrow="— 03 · Motion System"
      title="Five eases. One language."
      lede="GSAP + Framer Motion + Motion One, choreographed by Lenis. Every transition is documented and tokenized."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {tokens.map((t, i) => (
          <motion.div
            key={t.name}
            initial={fadeUp.initial}
            whileInView={fadeUp.animate}
            viewport={viewportOnce}
            transition={{ ...fadeUp.transition, delay: i * 0.06 }}
            className="rounded-xl border border-latte/10 bg-bean-900/60 p-6"
          >
            <p className="eyebrow text-latte/80">ease.{t.name.toLowerCase()}</p>
            <h4 className="font-display text-2xl text-cream mt-3">{t.name}</h4>
            <p className="font-mono text-[11px] text-cream/55 mt-2">cubic-bezier({t.curve})</p>
            <p className="text-[13px] text-cream/65 mt-4 leading-relaxed">{t.use}</p>
          </motion.div>
        ))}
      </div>
    </EditorialSection>
  );
}

function PerformanceSection() {
  const { tier, fps } = useAdaptiveQuality();
  return (
    <EditorialSection
      id="performance"
      eyebrow="— 04 · Performance"
      title="Adaptive rendering. Always 60fps in front of the camera."
      lede="Dynamic imports, Suspense boundaries, FPS-driven DPR tiers. The cinema only runs at full intensity when the hardware can sustain it."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <PremiumCard eyebrow="— Live" title="Quality Tier" caption="Auto-derived from sustained FPS + device hints.">
          <p className="mt-6 font-display text-5xl text-latte capitalize">{tier}</p>
        </PremiumCard>
        <PremiumCard eyebrow="— Live" title="Frame Rate" caption="Sampled every 750ms via requestAnimationFrame.">
          <p className="mt-6 font-display text-5xl text-latte">{fps}<span className="text-2xl text-cream/50"> fps</span></p>
        </PremiumCard>
        <PremiumCard eyebrow="— Strategy" title="Three.js Budget" caption="DPR scaling + PerformanceMonitor + dynamic imports keep WebGL light.">
          <ul className="mt-6 space-y-2 text-[13px] text-cream/70">
            <li>· Lazy R3F Canvas (no SSR)</li>
            <li>· Adaptive DPR [1, 2] → [1, 1]</li>
            <li>· Suspense + dynamic chunks</li>
            <li>· prefers-reduced-motion respect</li>
          </ul>
        </PremiumCard>
      </div>
    </EditorialSection>
  );
}

function Footer() {
  return (
    <footer className="relative mt-section pb-16">
      <div className="editorial-container">
        <div className="hairline mb-12" />
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div>
            <p className="eyebrow mb-4">— Phase 01 Complete</p>
            <AnimatedText as="h3" className="font-display text-display text-cream max-w-xl text-balance">
              Foundation ready. Next: the scenes.
            </AnimatedText>
          </div>
          <p className="text-[12px] uppercase tracking-[0.32em] text-cream/40">© Techbuilderz · 2025</p>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <main className="relative min-h-screen">
      <Nav />
      <Hero />
      <DesignSystemSection />
      <ComponentsSection />
      <MotionSection />
      <PerformanceSection />
      <Footer />
    </main>
  );
}

export default App;
