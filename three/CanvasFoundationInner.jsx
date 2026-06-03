'use client';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, PerformanceMonitor } from '@react-three/drei';
import { useState } from 'react';

/** Placeholder R3F foundation — scene-less rig that proves Three.js is wired up.
 *  Phase 2 will replace the geometry with real bean / brew scenes.
 */
export default function CanvasFoundationInner({ dpr = [1, 2], tier = 'high' }) {
  const [adaptiveDpr, setAdaptiveDpr] = useState(dpr);
  return (
    <Canvas
      dpr={adaptiveDpr}
      gl={{ antialias: tier !== 'low', alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 4], fov: 38 }}
    >
      <PerformanceMonitor
        onDecline={() => setAdaptiveDpr([1, 1])}
        onIncline={() => setAdaptiveDpr(dpr)}
      />
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 2]} intensity={1.1} color="#FFF8EA" />
      <Float speed={1.2} rotationIntensity={0.8} floatIntensity={1.2}>
        <mesh>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color="#D5CEA3" metalness={0.4} roughness={0.25} />
        </mesh>
      </Float>
      <Environment preset="warehouse" />
    </Canvas>
  );
}
