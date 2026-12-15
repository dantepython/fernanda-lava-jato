'use client';

import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

interface BubblesProps {
  count?: number;
  minSize?: number;
  maxSize?: number;
  color?: string;
  opacity?: number;
  speed?: number;
}

export function Bubbles({
  count = 50,
  minSize = 0.1,
  maxSize = 0.5,
  color = '#38bdf8',
  opacity = 0.3,
  speed = 0.5,
}: BubblesProps) {
  const data = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const wobblePhases = new Float32Array(count);
    const wobbleSpeeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      resetBubble(i, positions, velocities, sizes, phases, wobblePhases, wobbleSpeeds);
    }

    return { positions, velocities, sizes, phases, wobblePhases, wobbleSpeeds };
  }, [count]);

  const geometryRef = useRef<THREE.BufferGeometry>(null);
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null);

  function resetBubble(
    i: number,
    positions: Float32Array,
    velocities: Float32Array,
    sizes: Float32Array,
    phases: Float32Array,
    wobblePhases: Float32Array,
    wobbleSpeeds: Float32Array
  ) {
    const i3 = i * 3;
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.random() * 3 + 1;

    positions[i3] = Math.cos(angle) * radius;
    positions[i3 + 1] = -3 + Math.random() * 1;
    positions[i3 + 2] = Math.sin(angle) * radius;

    velocities[i3] = (Math.random() - 0.5) * 0.005;
    velocities[i3 + 1] = Math.random() * 0.015 + 0.005;
    velocities[i3 + 2] = (Math.random() - 0.5) * 0.005;

    sizes[i] = Math.random() * (maxSize - minSize) + minSize;
    phases[i] = Math.random() * Math.PI * 2;
    wobblePhases[i] = Math.random() * Math.PI * 2;
    wobbleSpeeds[i] = Math.random() * 0.5 + 0.5;
  }

  useFrame((state, delta) => {
    if (!geometryRef.current) return;

    const posArray = geometryRef.current.attributes.position.array as Float32Array;
    const scaleArray = geometryRef.current.attributes.scale.array as Float32Array;
    const velocities = (geometryRef.current as any).userData.velocities;
    const sizes = (geometryRef.current as any).userData.sizes;
    const phases = (geometryRef.current as any).userData.phases;
    const wobblePhases = (geometryRef.current as any).userData.wobblePhases;
    const wobbleSpeeds = (geometryRef.current as any).userData.wobbleSpeeds;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      posArray[i3] += velocities[i3] * speed * delta * 60;
      posArray[i3 + 1] += velocities[i3 + 1] * speed * delta * 60;
      posArray[i3 + 2] += velocities[i3 + 2] * speed * delta * 60;

      // Wobble effect
      const wobble = Math.sin(state.clock.elapsedTime * wobbleSpeeds[i] * 2 + wobblePhases[i]) * 0.02;
      posArray[i3] += wobble;
      posArray[i3 + 2] += wobble * 0.5;

      // Pulsing scale
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.5 + phases[i]) * 0.15;
      scaleArray[i3] = sizes[i] * pulse;
      scaleArray[i3 + 1] = sizes[i] * pulse;
      scaleArray[i3 + 2] = sizes[i] * pulse;

      if (posArray[i3 + 1] > 4) {
        resetBubble(i, posArray, velocities, sizes, phases, wobblePhases, wobbleSpeeds);
      }
    }

    geometryRef.current.attributes.position.needsUpdate = true;
    geometryRef.current.attributes.scale.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={geometryRef}
      count={count}
      onInit={(mesh) => {
        mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        mesh.geometry = new THREE.SphereGeometry(1, 16, 12);
        mesh.geometry.scale(1, 1, 1);
      }}
    >
      <sphereGeometry args={[1, 16, 12]} />
      <meshPhysicalMaterial
        ref={materialRef}
        color={color}
        transparent
        opacity={opacity}
        transmission={0.9}
        thickness={0.5}
        roughness={0}
        metalness={0}
        ior={1.33}
        envMapIntensity={1}
        clearcoat={1}
        clearcoatRoughness={0.1}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </instancedMesh>
  );
}