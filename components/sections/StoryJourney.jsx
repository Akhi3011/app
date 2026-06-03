'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import StoryScene from './StoryScene';

const CHAPTERS = [
  {
    index: '01',
    chapter: 'Origins',
    title: 'Where the mountains breathe.',
    body:
      'At 1,850 meters above sea level, mist drapes the Andean canopy like silk. Slow-grown arabica matures in cool air, developing the floral acidity and stone-fruit sweetness that define our Heirloom blend.',
    metadata: [
      { label: 'Origin',     value: 'Huila, CO' },
      { label: 'Altitude',   value: '1,850 m' },
      { label: 'Cultivar',   value: 'Bourbon' },
      { label: 'Harvest',    value: 'Apr — Aug' },
    ],
    image:
      'https://images.unsplash.com/photo-1578401857035-2b447321fef6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwzfHxtaXN0eSUyMGNvZmZlZSUyMHBsYW50YXRpb24lMjBtb3VudGFpbnxlbnwwfHx8YmxhY2t8MTc4MDUwOTY2Mnww&ixlib=rb-4.1.0&q=85',
    imageAlt: 'Misty Andean mountain plantation at dawn',
  },
  {
    index: '02',
    chapter: 'Handpicked Excellence',
    title: 'One cherry. One vote.',
    body:
      'A trained picker passes the same branch up to seven times across a season — taking only fully ripe cherries, leaving the green to deepen. It is patient, manual, expensive. It is the only way.',
    metadata: [
      { label: 'Picking',    value: 'Selective' },
      { label: 'Yield',      value: '4 kg / tree' },
      { label: 'Defect',     value: '< 0.4%' },
      { label: 'Grade',      value: 'SHB EP' },
    ],
    image:
      'https://images.pexels.com/photos/6152430/pexels-photo-6152430.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    imageAlt: 'Hands picking ripe red coffee cherries',
    flip: true,
  },
  {
    index: '03',
    chapter: 'The Roasting Ritual',
    title: 'Eleven minutes that change everything.',
    body:
      'Inside a 1947 cast-iron drum, beans dance through Maillard, first crack, and development. Our master roaster works by ear, nose, and sight — chasing a 24-second window where caramel becomes nectar.',
    metadata: [
      { label: 'Drum',         value: '1947 Probat' },
      { label: 'Batch',        value: '6.4 kg' },
      { label: 'Curve',        value: 'Medium-Dark' },
      { label: 'Development',  value: '24%' },
    ],
    image:
      'https://images.unsplash.com/photo-1524350876685-274059332603?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHxjb2ZmZWUlMjByb2FzdGluZyUyMGJlYW5zJTIwZGFya3xlbnwwfHx8YmxhY2t8MTc4MDUwOTY2Mnww&ixlib=rb-4.1.0&q=85',
    imageAlt: 'Roasted coffee beans in burlap, dramatic light',
  },
  {
    index: '04',
    chapter: 'The Perfect Brew',
    title: 'Time, measured by the drop.',
    body:
      'Ninety-four degrees. A 1:16 ratio. A spiral bloom held for forty-five seconds. The water descends slowly through 22 grams of freshly-cracked grounds — a ceremony rehearsed thousands of times.',
    metadata: [
      { label: 'Method',      value: 'Pour Over' },
      { label: 'Temperature', value: '94 °C' },
      { label: 'Ratio',       value: '1 : 16' },
      { label: 'Bloom',       value: '0:45' },
    ],
    image:
      'https://images.pexels.com/photos/11069882/pexels-photo-11069882.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    imageAlt: 'Cinematic slow pour of dark coffee, steam rising',
    flip: true,
  },
  {
    index: '05',
    chapter: 'The Final Experience',
    title: 'A room that remembers you.',
    body:
      'Tungsten light. Hand-thrown ceramic. A counter cut from a single slab of travertine. The cafe is not a destination — it is a punctuation mark in your day. The last note of the composition.',
    metadata: [
      { label: 'Seats',       value: '24' },
      { label: 'Hours',       value: '7 — 22' },
      { label: 'Address',     value: 'Soho, NYC' },
      { label: 'Reservation', value: 'By invitation' },
    ],
    image:
      'https://images.unsplash.com/photo-1604946590963-d31c5939afb0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAxODF8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBjYWZlJTIwaW50ZXJpb3IlMjBkYXJrfGVufDB8fHxibGFja3wxNzgwNTA5NjYyfDA&ixlib=rb-4.1.0&q=85',
    imageAlt: 'Dark moody luxury cafe interior with amber lighting',
  },
];

/** Intro divider that opens the storytelling section with a dramatic counter. */
function Prelude() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y  = useTransform(scrollYProgress, [0, 1], ['0%', '-40%']);
  return (
    <section ref={ref} className="relative py-section overflow-hidden">
      <div className="editorial-container relative">
        <motion.div style={{ y }} className="flex flex-col items-center text-center">
          <p className="eyebrow text-latte/80 mb-10">— Volume I  ·  Five Movements</p>
          <h2 className="font-display text-cream text-balance leading-[0.92] tracking-tight text-[clamp(2.5rem,7.5vw,8rem)] max-w-5xl">
            From the cloud forests of Colombia,
            <br />
            <span className="italic text-latte">to the cup in your hand.</span>
          </h2>
          <div className="mt-14 hairline max-w-md" />
          <p className="mt-10 font-mono eyebrow text-cream/40">
            05 CHAPTERS  ·  11 YEARS  ·  ONE OBSESSION
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default function StoryJourney() {
  return (
    <div className="relative">
      <Prelude />
      {CHAPTERS.map((c) => (
        <StoryScene key={c.index} {...c} />
      ))}
    </div>
  );
}
