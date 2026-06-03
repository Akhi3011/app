'use client';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/** A single coffee bean — ellipsoid with a central groove. */
function Bean({ orbit, phase, radius, height, speed = 0.55, size = 1 }) {
  const ref = useRef();
  const groove = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + phase;
    const r = radius + Math.sin(t * 1.6 + phase) * 0.04;
    ref.current.position.x = Math.cos(t) * r;
    ref.current.position.z = Math.sin(t) * r;
    ref.current.position.y = height + Math.sin(t * 2 + phase) * 0.08;
    ref.current.rotation.y = t * 1.6;
    ref.current.rotation.x = Math.sin(t * 0.8) * 0.4;
    ref.current.rotation.z = Math.cos(t * 0.5) * 0.3;
  });
  return (
    <group ref={ref}>
      <mesh castShadow scale={[0.085 * size, 0.06 * size, 0.13 * size]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshPhysicalMaterial
          color="#3C2A21"
          roughness={0.55}
          metalness={0.08}
          clearcoat={0.4}
          clearcoatRoughness={0.5}
        />
      </mesh>
      {/* Groove down the middle */}
      <mesh ref={groove} scale={[0.006 * size, 0.062 * size, 0.135 * size]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#1A120B" roughness={0.9} />
      </mesh>
    </group>
  );
}

export default function OrbitingBeans({ count = 9 }) {
  const beans = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const phase = (i / count) * Math.PI * 2;
      const radius = 1.05 + ((i * 0.37) % 0.5);
      const height = 0.25 + Math.sin(i * 1.3) * 0.6;
      const speed = 0.35 + ((i * 0.09) % 0.35);
      const size = 0.85 + ((i * 0.13) % 0.5);
      arr.push({ phase, radius, height, speed, size });
    }
    return arr;
  }, [count]);

  return (
    <group>
      {beans.map((b, i) => (
        <Bean key={i} orbit={i} {...b} />
      ))}
    </group>
  );
}
