'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { CharacterRevealText } from '@/components/ui-luxury';

/**
 * StoryScene — a single chapter in the cinematic scroll narrative.
 * Includes parallax background image, masked reveal, side-rail metadata, and big editorial typography.
 */
export default function StoryScene({
  index,           // "01"
  chapter,         // "Origins"
  title,           // headline
  body,            // paragraph text
  metadata,        // [{ label, value }]
  image,           // image URL
  imageAlt,        // alt text
  flip = false,    // reverse layout
  accent = '#D5CEA3',
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY     = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1.0, 1.12]);
  const maskW    = useTransform(scrollYProgress, [0.0, 0.45], ['0%', '100%']);
  const textY    = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);
  const gradeOp  = useTransform(scrollYProgress, [0.0, 0.5, 1], [0.85, 0.55, 0.85]);

  return (
    <section ref={ref} className="relative min-h-[120vh] py-section overflow-hidden">
      <div className="editorial-container relative">
        <div className={`grid grid-cols-12 gap-6 md:gap-10 items-center ${flip ? 'lg:[direction:rtl]' : ''}`}>
          {/* Image column */}
          <motion.div
            className="col-span-12 lg:col-span-7 [direction:ltr]"
            style={{ y: textY }}
          >
            <div className="relative overflow-hidden rounded-md aspect-[4/5] md:aspect-[5/6] bg-bean-900 shadow-lifted">
              <motion.div className="absolute inset-0" style={{ y: imgY, scale: imgScale }}>
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  priority={index === '01'}
                  className="object-cover"
                />
              </motion.div>
              {/* Cinematic color grade overlay */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{ opacity: gradeOp, background: 'linear-gradient(180deg, rgba(26,18,11,0.05) 0%, rgba(26,18,11,0.55) 75%, rgba(26,18,11,0.92) 100%)' }}
              />
              {/* Mask reveal sweep */}
              <motion.div
                className="absolute inset-0 origin-left bg-espresso"
                style={{ width: useTransform(maskW, (v) => `calc(100% - ${v})`) }}
              />
              {/* Chapter index plate */}
              <div className="absolute left-6 top-6 flex items-center gap-3">
                <span className="font-mono text-[11px] tracking-[0.32em] text-latte/80">CH. {index}</span>
                <span className="h-px w-10 bg-latte/40" />
              </div>
              {/* Bottom credit */}
              <div className="absolute left-6 bottom-6 right-6 flex items-end justify-between text-cream/70">
                <p className="font-display italic text-[20px] md:text-[28px] leading-none text-balance">{chapter}</p>
                <p className="eyebrow">{metadata?.[0]?.label}: {metadata?.[0]?.value}</p>
              </div>
            </div>
          </motion.div>

          {/* Text column */}
          <motion.div
            className="col-span-12 lg:col-span-5 [direction:ltr]"
            style={{ y: useTransform(scrollYProgress, [0, 1], ['-3%', '3%']) }}
          >
            <div className="max-w-xl">
              <p className="eyebrow text-latte mb-6">
                <span style={{ color: accent }}>— Chapter {index}</span>  ·  {chapter}
              </p>
              <h2 className="font-display text-cream text-display md:text-display-lg leading-[0.95] tracking-tight text-balance">
                <CharacterRevealText as="span" text={title} splitBy="word" />
              </h2>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left' }}
                className="my-8 h-px w-32 bg-latte/40"
              />
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-cream/70 text-body-lg leading-relaxed text-pretty"
              >
                {body}
              </motion.p>
              {/* Metadata table */}
              <dl className="mt-12 grid grid-cols-2 gap-y-6 gap-x-8">
                {metadata?.map((m, i) => (
                  <motion.div
                    key={m.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.7, delay: 0.65 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="border-t border-latte/15 pt-3"
                  >
                    <dt className="eyebrow text-cream/40">{m.label}</dt>
                    <dd className="mt-2 font-display text-latte text-xl">{m.value}</dd>
                  </motion.div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
