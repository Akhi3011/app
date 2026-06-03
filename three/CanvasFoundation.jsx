'use client';
import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import { useAdaptiveQuality } from '@/hooks/use-adaptive-quality';

// Three.js entry point is dynamically imported so SSR + initial JS stay lean.
const Inner = dynamic(() => import('./CanvasFoundationInner'), { ssr: false });

export default function CanvasFoundation(props) {
  const { dpr, tier } = useAdaptiveQuality();
  return (
    <Suspense fallback={null}>
      <Inner dpr={dpr} tier={tier} {...props} />
    </Suspense>
  );
}
