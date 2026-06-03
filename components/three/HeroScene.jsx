'use client';
import { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, ContactShadows, AccumulativeShadows, RandomizedLight } from '@react-three/drei';
import * as THREE from 'three';
import CoffeeCup from './CoffeeCup';
import OrbitingBeans from './OrbitingBeans';
import Steam from './Steam';
import { useAdaptiveQuality } from '@/hooks/use-adaptive-quality';

/** Cinematic rig: subtle camera dolly from mouse + scroll-driven cup rotation. */
function Rig({ stageRef }) {
  const target = useRef(new THREE.Vector3());
  const { camera, mouse } = useThree();

  useFrame((_, delta) => {
    const sy = typeof window !== 'undefined' ? window.scrollY : 0;
    const sp = Math.min(1, sy / (window.innerHeight * 1.4 || 1)); // scroll progress 0→1 across ~1.4 viewports

    // Cup rotation + tilt as user scrolls
    if (stageRef.current) {
      stageRef.current.rotation.y = THREE.MathUtils.lerp(
        stageRef.current.rotation.y, sp * Math.PI * 0.9, 1 - Math.pow(0.001, delta),
      );
      stageRef.current.rotation.x = THREE.MathUtils.lerp(
        stageRef.current.rotation.x, sp * -0.18, 1 - Math.pow(0.001, delta),
      );
      stageRef.current.position.y = THREE.MathUtils.lerp(
        stageRef.current.position.y, -sp * 0.35, 1 - Math.pow(0.001, delta),
      );
    }

    // Mouse parallax on camera
    target.current.set(mouse.x * 0.6, 0.55 + mouse.y * 0.18, 4.6 - sp * 0.6);
    camera.position.lerp(target.current, 1 - Math.pow(0.001, delta));
    camera.lookAt(0, 0.45 - sp * 0.3, 0);
  });
  return null;
}

function Stage({ stageRef }) {
  return (
    <group ref={stageRef} position={[0, 0, 0]}>
      <CoffeeCup />
      <OrbitingBeans count={9} />
      <Steam origin={[0, 0.55, 0]} />
    </group>
  );
}

export default function HeroScene() {
  const { dpr, tier } = useAdaptiveQuality();
  const stageRef = useRef();

  return (
    <Canvas
      shadows
      dpr={dpr}
      gl={{ antialias: tier !== 'low', alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0.8, 4.8], fov: 32 }}
    >
      {/* Cinematic lighting setup */}
      <ambientLight intensity={0.18} />
      {/* Key light — warm tungsten from upper right */}
      <directionalLight
        castShadow
        position={[3.2, 4.5, 2.5]}
        intensity={1.6}
        color="#FFD9A8"
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0005}
      />
      {/* Fill — cool moonlight from left */}
      <directionalLight position={[-3, 2, 1.5]} intensity={0.4} color="#7090B0" />
      {/* Rim — latte glow from behind */}
      <pointLight position={[0, 2.5, -3]} intensity={2.4} color="#D5CEA3" distance={8} decay={1.2} />
      {/* Bottom bounce */}
      <pointLight position={[0, -1.5, 1]} intensity={0.5} color="#3C2A21" distance={4} />

      <Stage stageRef={stageRef} />

      {/* Soft contact shadow under the saucer */}
      <ContactShadows position={[0, -0.601, 0]} opacity={0.55} scale={6} blur={2.6} far={2} resolution={tier === 'low' ? 256 : 512} color="#000" />

      <Rig stageRef={stageRef} />

      <Environment preset="apartment" environmentIntensity={0.45} />
      <fog attach="fog" args={['#1A120B', 5, 11]} />
    </Canvas>
  );
}
