'use client';

import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

interface FoamParticlesProps {
  count?: number;
  size?: number;
  spread?: number;
  color?: string;
  opacity?: number;
}

export function FoamParticles({
  count = 1500,
  size = 0.05,
  spread = 3,
  color = '#ffffff',
  opacity = 0.4,
}: FoamParticlesProps) {
  const data = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const lifetimes = new Float32Array(count);
    const maxLifetimes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      resetParticle(i, positions, velocities, scales, lifetimes, maxLifetimes, spread);
    }

    return { positions, velocities, scales, lifetimes, maxLifetimes };
  }, [count, spread]);

  const geometryRef = useRef<THREE.BufferGeometry>(null);

  function resetParticle(
    i: number,
    positions: Float32Array,
    velocities: Float32Array,
    scales: Float32Array,
    lifetimes: Float32Array,
    maxLifetimes: Float32Array,
    spread: number
  ) {
    const i3 = i * 3;
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.random() * spread * 0.5;

    positions[i3] = Math.cos(angle) * radius;
    positions[i3 + 1] = -1.5 + Math.random() * 0.5;
    positions[i3 + 2] = Math.sin(angle) * radius;

    velocities[i3] = (Math.random() - 0.5) * 0.02;
    velocities[i3 + 1] = Math.random() * 0.03 + 0.01;
    velocities[i3 + 2] = (Math.random() - 0.5) * 0.02;

    scales[i] = Math.random() * 0.5 + 0.3;
    lifetimes[i] = 0;
    maxLifetimes[i] = Math.random() * 60 + 60;
  }

  useFrame((state, delta) => {
    if (!geometryRef.current) return;

    const posArray = geometryRef.current.attributes.position.array as Float32Array;
    const scaleArray = geometryRef.current.attributes.scale.array as Float32Array;
    const alphaArray = geometryRef.current.attributes.aAlpha.array as Float32Array;
    const velocities = (geometryRef.current as any).userData.velocities;
    const lifetimes = (geometryRef.current as any).userData.lifetimes;
    const maxLifetimes = (geometryRef.current as any).userData.maxLifetimes;
    const scales = (geometryRef.current as any).userData.scales;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      lifetimes[i] += delta * 60;

      if (lifetimes[i] >= maxLifetimes[i]) {
        resetParticle(i, posArray, velocities, scales, lifetimes, maxLifetimes, spread);
        continue;
      }

      const lifeRatio = lifetimes[i] / maxLifetimes[i];

      posArray[i3] += velocities[i3] * delta * 60;
      posArray[i3 + 1] += velocities[i3 + 1] * delta * 60;
      posArray[i3 + 2] += velocities[i3 + 2] * delta * 60;

      // Expandir e desaparecer
      const currentScale = scales[i] * (1 + lifeRatio * 2);
      scaleArray[i] = currentScale;
      alphaArray[i] = (1 - lifeRatio) * 0.5;

      // Deriva horizontal suave
      posArray[i3] += Math.sin(state.clock.elapsedTime * 1.5 + i) * 0.0005;
      posArray[i3 + 2] += Math.cos(state.clock.elapsedTime * 1.2 + i) * 0.0005;
    }

    geometryRef.current.attributes.position.needsUpdate = true;
    geometryRef.current.attributes.scale.needsUpdate = true;
    geometryRef.current.attributes.aAlpha.needsUpdate = true;
  });

  return (
    <points
      ref={geometryRef}
      onInit={(geometry) => {
        geometry.setAttribute('position', new THREE.BufferAttribute(data.positions, 3));
        geometry.setAttribute('scale', new THREE.BufferAttribute(data.scales, 1));
        geometry.setAttribute('aAlpha', new THREE.BufferAttribute(new Float32Array(count).fill(0.5), 1));
        (geometry as any).userData = {
          velocities: data.velocities,
          lifetimes: data.lifetimes,
          maxLifetimes: data.maxLifetimes,
          scales: data.scales,
        };
      }}
    >
      <pointsMaterial
        color={color}
        size={size}
        transparent
        opacity={opacity}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexColors={false}
        alphaTest={0.01}
      >
        <primitive
          object={new THREE.SpriteMaterial({
            color,
            transparent: true,
            opacity,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })}
        />
      </pointsMaterial>
    </points>
  );
}