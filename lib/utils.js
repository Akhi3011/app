import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const cn = (...inputs) => twMerge(clsx(inputs));

export const clamp = (n, min, max) => Math.min(Math.max(n, min), max);
export const lerp  = (a, b, t) => a + (b - a) * t;
export const map   = (n, a, b, c, d) => ((n - a) / (b - a)) * (d - c) + c;
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
