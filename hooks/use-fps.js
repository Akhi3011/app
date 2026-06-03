'use client';
import { useEffect, useState, useRef } from 'react';

/** Lightweight FPS monitor — sampled every 500ms to avoid jank. */
export const useFps = (sample = 500) => {
  const [fps, setFps] = useState(60);
  const frames = useRef(0);
  const last   = useRef(typeof performance !== 'undefined' ? performance.now() : 0);
  const raf    = useRef(0);

  useEffect(() => {
    const loop = (t) => {
      frames.current += 1;
      if (t - last.current >= sample) {
        setFps(Math.round((frames.current * 1000) / (t - last.current)));
        frames.current = 0;
        last.current = t;
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, [sample]);

  return fps;
};
