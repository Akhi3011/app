'use client';
import { useEffect, useState } from 'react';
import { useFps } from './use-fps';

/**
 * Returns a quality tier ('low' | 'medium' | 'high') derived from sustained FPS
 * + device hints. Three.js scenes downgrade DPR / postFX based on this.
 */
export const useAdaptiveQuality = () => {
  const fps = useFps(750);
  const [tier, setTier] = useState('high');

  useEffect(() => {
    if (typeof navigator === 'undefined') return;
    const cores  = navigator.hardwareConcurrency || 4;
    const mem    = navigator.deviceMemory || 4;
    const mobile = /Mobi|Android/i.test(navigator.userAgent);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let base = 'high';
    if (mobile || cores <= 4 || mem <= 4) base = 'medium';
    if (reduced || cores <= 2 || mem <= 2) base = 'low';
    setTier(base);
  }, []);

  useEffect(() => {
    if (fps < 30 && tier !== 'low')    setTier('low');
    else if (fps < 50 && tier === 'high') setTier('medium');
  }, [fps, tier]);

  const dpr = tier === 'high' ? [1, 2] : tier === 'medium' ? [1, 1.5] : [1, 1];
  return { tier, fps, dpr };
};
