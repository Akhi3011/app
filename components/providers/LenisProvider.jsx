'use client';
import { createContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { bindLenisToScrollTrigger } from '@/lib/motion/gsap';

export const LenisContext = createContext(null);

export default function LenisProvider({ children }) {
  const lenisRef = useRef(null);
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const instance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reduced,
      smoothTouch: false,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.4,
      lerp: 0.1,
    });
    lenisRef.current = instance;
    setLenis(instance);

    const unbind = bindLenisToScrollTrigger(instance);
    document.documentElement.classList.add('lenis');

    return () => {
      unbind?.();
      instance.destroy();
      document.documentElement.classList.remove('lenis');
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
