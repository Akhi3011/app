'use client';
import { motion } from 'framer-motion';
import { MagneticButton, LuxuryButton, CharacterRevealText } from '@/components/ui-luxury';
import { ArrowUpRight, Instagram, Mail } from 'lucide-react';

export default function Outro() {
  return (
    <section className="relative py-editorial overflow-hidden">
      {/* Layered ambient glow */}
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.4 }}
      >
        <div className="absolute inset-0" style={{ background: 'radial-gradient(60% 40% at 50% 50%, rgba(213,206,163,0.16), transparent 70%)' }} />
      </motion.div>

      <div className="editorial-container relative">
        <div className="text-center">
          <p className="eyebrow text-latte mb-10">— An Invitation</p>
          <h2 className="font-display text-cream leading-[0.92] tracking-tight text-[clamp(2.75rem,9vw,9rem)] text-balance">
            <CharacterRevealText as="span" text="Taste" splitBy="word" />
            <br />
            <span className="italic text-latte">
              <CharacterRevealText as="span" text="the difference." splitBy="word" delay={0.3} />
            </span>
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 mx-auto max-w-xl text-body-lg text-cream/65 text-pretty"
          >
            Reserve a seat at our private tasting bar in Soho.
            Five cups, five continents, one unforgettable evening.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 flex flex-wrap items-center justify-center gap-5"
          >
            <MagneticButton>
              <LuxuryButton size="lg" variant="primary">
                Request An Invitation <ArrowUpRight size={14} />
              </LuxuryButton>
            </MagneticButton>
            <MagneticButton strength={0.25}>
              <LuxuryButton size="lg" variant="outline">
                Subscribe To The Journal
              </LuxuryButton>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Footer block */}
        <div className="mt-section">
          <div className="hairline mb-16" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-cream/65 text-[14px] leading-relaxed">
            <div>
              <p className="eyebrow text-cream/40 mb-4">Studio</p>
              <p>148 Crosby Street</p>
              <p>Soho, New York</p>
            </div>
            <div>
              <p className="eyebrow text-cream/40 mb-4">Hours</p>
              <p>Mon — Fri  ·  07:00 — 22:00</p>
              <p>Weekends  ·  08:00 — 24:00</p>
            </div>
            <div>
              <p className="eyebrow text-cream/40 mb-4">Connect</p>
              <a className="flex items-center gap-2 hover:text-latte transition-colors" href="#"><Instagram size={14} /> @techbuilderz</a>
              <a className="flex items-center gap-2 hover:text-latte transition-colors mt-1" href="#"><Mail size={14} /> hello@techbuilderz</a>
            </div>
            <div>
              <p className="eyebrow text-cream/40 mb-4">Reservation</p>
              <p>By invitation only.</p>
              <a href="#" className="text-latte hover:underline">Apply for access →</a>
            </div>
          </div>
          <div className="mt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-cream/40 text-[12px] tracking-[0.32em] uppercase">
            <p>© Techbuilderz  ·  Crafted in 2025</p>
            <p>Every Bean Has A Story</p>
          </div>
        </div>
      </div>
    </section>
  );
}
