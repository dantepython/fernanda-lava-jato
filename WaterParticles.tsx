'use client';

import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

interface WaterParticlesProps {
  count?: number;
  size?: number;
  speed?: number;
  color?: string;
  opacity?: number;
}

export function WaterParticles({
  count = 2000,
  size = 0.02,
  speed = 0.3,
  color = '#0ea5e9',
  opacity = 0.6,
}: WaterParticlesProps) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 2 + 0.5;
      const height = (Math.random() - 0.5) * 4;

      arr[i3] = Math.cos(angle) * radius;
      arr[i3 + 1] = height;
      arr[i3 + 2] = Math.sin(angle) * radius;

      velocities[i3] = (Math.random() - 0.5) * 0.01;
      velocities[i3 + 1] = Math.random() * 0.02 + 0.01;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.01;

      sizes[i] = Math.random() * 0.5 + 0.5;
      phases[i] = Math.random() * Math.PI * 2;
    }
    return { positions: arr, velocities, sizes, phases };
  }, [count]);

  const geometryRef = useRef<THREE.BufferGeometry>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);

  useFrame((state, delta) => {
    if (!geometryRef.current) return;

    const posArray = geometryRef.current.attributes.position.array as Float32Array;
    const velocities = (geometryRef.current as any).userData.velocities;
    const phases = (geometryRef.current as any).userData.phases;
    const sizes = (geometryRef.current as any).userData.sizes;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      posArray[i3 + 1] += velocities[i3 + 1] * speed * delta * 60;
      posArray[i3] += Math.sin(state.clock.elapsedTime * 2 + phases[i]) * 0.001;
      posArray[i3 + 2] += Math.cos(state.clock.elapsedTime * 1.5 + phases[i]) * 0.001;

      if (posArray[i3 + 1] > 3) {
        posArray[i3 + 1] = -2;
        posArray[i3] = (Math.random() - 0.5) * 4;
        posArray[i3 + 2] = (Math.random() - 0.5) * 4;
      }
    }

    geometryRef.current.attributes.position.needsUpdate = true;

    const sizeArray = geometryRef.current.attributes.size.array as Float32Array;
    for (let i = 0; i < count; i++) {
      sizeArray[i] = sizes[i] * (1 + Math.sin(state.clock.elapsedTime * 3 + phases[i]) * 0.3);
    }
    geometryRef.current.attributes.size.needsUpdate = true;
  });

  return (
    <points
      ref={geometryRef}
      onInit={(geometry) => {
        geometry.setAttribute('position', new THREE.BufferAttribute(positions.positions, 3));
        geometry.setAttribute('size', new THREE.BufferAttribute(positions.sizes, 1));
        geometry.setAttribute('aPhase', new THREE.BufferAttribute(positions.phases, 1));
        (geometry as any).userData = {
          velocities: positions.velocities,
          phases: positions.phases,
          sizes: positions.sizes,
        };
      }}
    >
      <pointsMaterial
        ref={materialRef}
        color={color}
        size={size}
        transparent
        opacity={opacity}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}