'use client';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/** Generates a soft circular gradient texture in-memory — the steam puff. */
function makeSmokeTexture() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0.0, 'rgba(255,248,234,0.55)');
  g.addColorStop(0.4, 'rgba(213,206,163,0.22)');
  g.addColorStop(1.0, 'rgba(255,248,234,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Volumetric-feel steam composed of rising sprite billboards with sin-noise drift. */
export default function Steam({ count = 22, origin = [0, 0.4, 0], spread = 0.35, rise = 2.6 }) {
  const tex = useMemo(() => makeSmokeTexture(), []);
  const group = useRef();
  const data = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        seed: Math.random() * 1000,
        speed: 0.18 + Math.random() * 0.22,
        scale: 0.55 + Math.random() * 0.9,
        offset: (Math.random() - 0.5) * spread,
        offsetZ: (Math.random() - 0.5) * spread,
        phaseDelay: (i / count) * 2.2,
      })),
    [count, spread],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    group.current.children.forEach((sprite, i) => {
      const d = data[i];
      const lifetime = 3.2;
      const local = ((t * d.speed + d.phaseDelay) % lifetime) / lifetime; // 0→1
      const y = origin[1] + local * rise;
      const sway = Math.sin(t * 0.8 + d.seed) * 0.18 * local;
      sprite.position.set(
        origin[0] + d.offset + sway,
        y,
        origin[2] + d.offsetZ + Math.cos(t * 0.6 + d.seed) * 0.12 * local,
      );
      const s = d.scale * (0.6 + local * 1.5);
      sprite.scale.set(s, s, s);
      const opacity = (1 - local) * 0.55 * Math.min(local * 4, 1);
      sprite.material.opacity = opacity;
      sprite.material.rotation += 0.002 + d.speed * 0.001;
    });
  });

  return (
    <group ref={group}>
      {data.map((_, i) => (
        <sprite key={i}>
          <spriteMaterial
            map={tex}
            color="#FFF8EA"
            transparent
            depthWrite={false}
            opacity={0}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      ))}
    </group>
  );
}
