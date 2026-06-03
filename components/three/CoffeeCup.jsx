'use client';
import { useMemo } from 'react';
import * as THREE from 'three';

/** Procedurally-modeled luxury espresso cup using LatheGeometry + handle + saucer. */
export default function CoffeeCup({ scrollRef }) {
  // Cup silhouette — revolved 360° around Y
  const cupPoints = useMemo(() => {
    const p = [];
    // outside profile (bottom → top)
    p.push(new THREE.Vector2(0.00, 0.00));
    p.push(new THREE.Vector2(0.42, 0.00));
    p.push(new THREE.Vector2(0.52, 0.04));
    p.push(new THREE.Vector2(0.56, 0.10));
    p.push(new THREE.Vector2(0.60, 0.30));
    p.push(new THREE.Vector2(0.66, 0.65));
    p.push(new THREE.Vector2(0.72, 0.95));
    p.push(new THREE.Vector2(0.74, 1.00)); // rim top outer
    p.push(new THREE.Vector2(0.70, 1.005)); // rim top
    p.push(new THREE.Vector2(0.68, 1.00)); // rim top inner
    // inside profile (top → bottom)
    p.push(new THREE.Vector2(0.62, 0.94));
    p.push(new THREE.Vector2(0.58, 0.60));
    p.push(new THREE.Vector2(0.50, 0.25));
    p.push(new THREE.Vector2(0.42, 0.12));
    p.push(new THREE.Vector2(0.00, 0.10));
    return p;
  }, []);

  // Coffee surface mesh — the dark liquid at the top of the cup
  return (
    <group position={[0, -0.55, 0]} scale={1.2}>
      {/* Saucer */}
      <mesh position={[0, -0.04, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.15, 1.15, 0.05, 96]} />
        <meshPhysicalMaterial
          color="#1A120B"
          roughness={0.35}
          metalness={0.05}
          clearcoat={0.6}
          clearcoatRoughness={0.25}
        />
      </mesh>
      {/* Saucer well */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <torusGeometry args={[0.55, 0.02, 24, 96]} />
        <meshStandardMaterial color="#0E0905" roughness={0.6} />
      </mesh>

      {/* Cup body (lathe) */}
      <mesh castShadow receiveShadow>
        <latheGeometry args={[cupPoints, 96]} />
        <meshPhysicalMaterial
          color="#1A120B"
          roughness={0.28}
          metalness={0.02}
          clearcoat={0.85}
          clearcoatRoughness={0.18}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Coffee surface (liquid disc just below rim) */}
      <mesh position={[0, 0.95, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.6, 96]} />
        <meshPhysicalMaterial
          color="#0a0502"
          roughness={0.08}
          metalness={0.0}
          clearcoat={1}
          clearcoatRoughness={0.04}
          emissive="#3C2A21"
          emissiveIntensity={0.08}
        />
      </mesh>
      {/* Crema ring */}
      <mesh position={[0, 0.951, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.5, 0.6, 96]} />
        <meshStandardMaterial color="#8C7A52" roughness={0.55} opacity={0.6} transparent />
      </mesh>

      {/* Handle — partial torus on the right side */}
      <mesh position={[0.78, 0.55, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.22, 0.055, 32, 64, Math.PI * 1.05]} />
        <meshPhysicalMaterial
          color="#1A120B"
          roughness={0.28}
          clearcoat={0.85}
          clearcoatRoughness={0.18}
        />
      </mesh>
    </group>
  );
}
