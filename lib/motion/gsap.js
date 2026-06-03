// =========================================================================
// TECHBUILDERZ — GSAP TIMELINE FACTORY (with ScrollTrigger + Lenis bridge)
// =========================================================================
'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { easing } from '@/lib/design/tokens';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  // Luxury default ease registry
  gsap.defaults({ ease: 'power3.out', duration: 0.8 });
  gsap.registerEase('luxury',  (p) => 1 - Math.pow(1 - p, 3));
  gsap.registerEase('porsche', (p) => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
}

export { gsap, ScrollTrigger };

/** Reveal a node with a luxury fade-up timeline. */
export const revealUp = (target, opts = {}) => {
  return gsap.fromTo(
    target,
    { autoAlpha: 0, y: 32, filter: 'blur(8px)' },
    { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 1.1, ease: 'luxury', ...opts },
  );
};

/** Pin a hero section and play through a timeline. */
export const pinTimeline = (trigger, build) => {
  const tl = gsap.timeline({
    scrollTrigger: { trigger, start: 'top top', end: '+=120%', scrub: 1, pin: true, anticipatePin: 1 },
  });
  build(tl);
  return tl;
};

/** Bridge GSAP ScrollTrigger to Lenis. Call once Lenis is available. */
export const bindLenisToScrollTrigger = (lenis) => {
  if (!lenis || typeof window === 'undefined') return () => {};
  const onScroll = () => ScrollTrigger.update();
  lenis.on('scroll', onScroll);
  const raf = (time) => { lenis.raf(time * 1000); };
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  return () => { lenis.off('scroll', onScroll); gsap.ticker.remove(raf); };
};

export const luxuryEases = easing;
