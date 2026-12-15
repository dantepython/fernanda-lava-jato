'use client';

import { Canvas } from '@react-three/fiber';
import { Html, useLoader } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef, Suspense } from 'react';
import * as THREE from 'three';
import { WaterParticles } from './WaterParticles';
import { FoamParticles } from './FoamParticles';
import { Bubbles } from './Bubbles';
import { LowPolyCar } from './LowPolyCar';

function HeroSceneContent() {
  const cameraRef = useRef<THREE.Camera>(null);

  useFrame((state) => {
    if (cameraRef.current) {
      // Suave movimento de câmera
      cameraRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.5;
      cameraRef.current.position.y = Math.cos(state.clock.elapsedTime * 0.1) * 0.3 + 0.5;
      cameraRef.current.lookAt(0, -0.2, 0);
    }
  });

  return (
    <>
      <camera ref={cameraRef} position={[0, 0.5, 5]} fov={50} />

      {/* Luzes */}
      <ambientLight color="#ffffff" intensity={0.5} />
      <directionalLight
        position={[5, 10, 5]}
        color="#ffffff"
        intensity={1.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.1}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <pointLight position={[-3, 3, 3]} color="#0ea5e9" intensity={0.5} decay={2} />
      <pointLight position={[3, 2, -3]} color="#d946ef" intensity={0.3} decay={2} />

      {/* Chão reflexivo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshPhysicalMaterial
          color="#0a0f1a"
          metalness={0.9}
          roughness={0.1}
          transmission={0.3}
          thickness={0.5}
          ior={1.33}
          envMapIntensity={1}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Partículas de água (jatos) */}
      <WaterParticles count={3000} size={0.025} speed={0.4} color="#0ea5e9" opacity={0.6} />
      <WaterParticles count={1500} size={0.015} speed={0.6} color="#38bdf8" opacity={0.4} />

      {/* Espuma */}
      <FoamParticles count={2000} size={0.06} spread={4} color="#ffffff" opacity={0.35} />

      {/* Bolhas de sabão */}
      <Bubbles count={80} minSize={0.08} maxSize={0.4} color="#38bdf8" opacity={0.25} speed={0.4} />

      {/* Carro low-poly */}
      <LowPolyCar
        position={[0, -0.5, 0]}
        rotation={[0, 0, 0]}
        scale={1.2}
        color="#0ea5e9"
        autoRotate={true}
      />

      {/* Partículas extras ao redor do carro */}
      <WaterParticles count={1000} size={0.02} speed={0.3} color="#38bdf8" opacity={0.5} />
    </>
  );
}

export function HeroScene() {
  return (
    <div className="relative w-full h-screen min-h-[600px] overflow-hidden">
      <Canvas
        camera={{ position: [0, 0.5, 5], fov: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          preserveDrawingBuffer: false,
          powerPreference: 'high-performance',
        }}
        shadows={false}
        dpr={[1, 2]}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
        onCreated={(state) => {
          state.gl.setAnimationLoop(state.animate);
        }}
      >
        <color attach="background" args={['#0a0f1a']} />
        <fog attach="fog" args={['#0a0f1a', 2, 50]} />
        <Suspense fallback={null}>
          <HeroSceneContent />
        </Suspense>
      </Canvas>

      {/* Overlay de gradiente para melhor legibilidade do texto */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: `
            linear-gradient(180deg,
              rgba(10, 15, 26, 0.8) 0%,
              rgba(10, 15, 26, 0.3) 40%,
              rgba(10, 15, 26, 0) 60%,
              rgba(10, 15, 26, 0.3) 80%,
              rgba(10, 15, 26, 0.9) 100%
            )
          `,
        }}
      />

      {/* Indicador de scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <svg
          className="w-6 h-6 text-white/70"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </div>
  );
}