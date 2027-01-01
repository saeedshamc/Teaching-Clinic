'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

// Procedural aurora ring — no external assets, fully deterministic.
function AuroraRing() {
  const mesh = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => new THREE.TorusGeometry(2.4, 0.06, 16, 128), []);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#7dd3fc',
        emissive: '#38bdf8',
        emissiveIntensity: 1.4,
        roughness: 0.25,
        metalness: 0.6,
      }),
    []
  );

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = state.clock.elapsedTime * 0.12;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.18;
    mesh.current.rotation.z = state.clock.elapsedTime * 0.05;
  });

  return (
    <mesh ref={mesh} geometry={geometry} material={material} rotation={[Math.PI / 3, 0, 0]} />
  );
}

function Core() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!mesh.current) return;
    const s = 1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.08;
    mesh.current.scale.setScalar(s);
  });
  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.1, 1]} />
        <meshStandardMaterial
          color="#e0f2fe"
          emissive="#0ea5e9"
          emissiveIntensity={0.9}
          roughness={0.15}
          metalness={0.3}
          flatShading
        />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <div className="hero-canvas" role="img" aria-label="Animated 3D aurora scene">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.4, 6], fov: 45 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#050816']} />
        <fog attach="fog" args={['#050816', 8, 18]} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 6, 4]} intensity={1.2} color="#bae6fd" />
        <pointLight position={[-4, -2, 2]} intensity={20} color="#818cf8" />
        <Stars radius={60} depth={40} count={2500} factor={3} saturation={0} fade speed={0.6} />
        <Core />
        <AuroraRing />
      </Canvas>
    </div>
  );
}
