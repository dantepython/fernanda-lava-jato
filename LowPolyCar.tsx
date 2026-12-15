'use client';

import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

interface LowPolyCarProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  color?: string;
  autoRotate?: boolean;
}

export function LowPolyCar({
  position = [0, -0.5, 0],
  rotation = [0, 0, 0],
  scale = 1,
  color = '#0ea5e9',
  autoRotate = true,
}: LowPolyCarProps) {
  const groupRef = useRef<THREE.Group>(null);
  const wheelsRef = useRef<THREE.Mesh[]>([]);
  const bodyRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2;
    }

    // Animação de suspensão nas rodas
    if (wheelsRef.current.length > 0) {
      wheelsRef.current.forEach((wheel, i) => {
        wheel.rotation.x += delta * 2;
        const bounce = Math.sin(state.clock.elapsedTime * 3 + i) * 0.02;
        wheel.position.y = -0.35 + bounce;
      });
    }

    // Leve balanço do corpo
    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.02;
    }
  });

  // Geometria low-poly do carro
  const createCarGeometry = () => {
    const group = new THREE.Group();

    // Corpo principal (caixa alongada)
    const bodyGeometry = new THREE.BoxGeometry(2.2, 0.8, 1.1);
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.3,
      metalness: 0.7,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 0.3;
    body.castShadow = true;
    body.receiveShadow = true;
    bodyRef.current = body;
    group.add(body);

    // Cabine (caixa menor em cima)
    const cabinGeometry = new THREE.BoxGeometry(1.2, 0.7, 0.9);
    const cabinMaterial = new THREE.MeshStandardMaterial({
      color: '#1e293b',
      roughness: 0.1,
      metalness: 0.9,
      transmission: 0.3,
      thickness: 0.5,
      ior: 1.5,
    });
    const cabin = new THREE.Mesh(cabinGeometry, cabinMaterial);
    cabin.position.set(0, 0.85, -0.1);
    cabin.castShadow = true;
    group.add(cabin);

    // Capô frontal
    const hoodGeometry = new THREE.BoxGeometry(1.3, 0.4, 1.1);
    const hood = new THREE.Mesh(hoodGeometry, bodyMaterial);
    hood.position.set(0, 0.2, 0.8);
    hood.castShadow = true;
    group.add(hood);

    // Traseira
    const trunkGeometry = new THREE.BoxGeometry(1.3, 0.4, 1.1);
    const trunk = new THREE.Mesh(trunkGeometry, bodyMaterial);
    trunk.position.set(0, 0.2, -0.8);
    trunk.castShadow = true;
    group.add(trunk);

    // Rodas
    const wheelGeometry = new THREE.CylinderGeometry(0.35, 0.35, 0.15, 16);
    const wheelMaterial = new THREE.MeshStandardMaterial({
      color: '#0f172a',
      roughness: 0.8,
      metalness: 0.2,
    });

    const wheelPositions = [
      [-0.9, -0.35, 0.6],  // frente esquerda
      [0.9, -0.35, 0.6],   // frente direita
      [-0.9, -0.35, -0.6], // trás esquerda
      [0.9, -0.35, -0.6],  // trás direita
    ];

    wheelPositions.forEach((pos, i) => {
      const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
      wheel.position.set(...pos);
      wheel.rotation.z = Math.PI / 2;
      wheel.castShadow = true;
      wheel.receiveShadow = true;
      wheelsRef.current.push(wheel);
      group.add(wheel);
    });

    // Detalhes: faróis
    const lightGeometry = new THREE.BoxGeometry(0.15, 0.1, 0.2);
    const lightMaterial = new THREE.MeshBasicMaterial({
      color: '#fef08a',
      transparent: true,
      opacity: 0.9,
    });

    const frontLightL = new THREE.Mesh(lightGeometry, lightMaterial);
    frontLightL.position.set(-0.5, 0.25, 1.05);
    group.add(frontLightL);

    const frontLightR = new THREE.Mesh(lightGeometry, lightMaterial);
    frontLightR.position.set(0.5, 0.25, 1.05);
    group.add(frontLightR);

    // Lanternas traseiras
    const rearLightMaterial = new THREE.MeshBasicMaterial({
      color: '#f87171',
      transparent: true,
      opacity: 0.9,
    });

    const rearLightL = new THREE.Mesh(lightGeometry, rearLightMaterial);
    rearLightL.position.set(-0.5, 0.25, -1.05);
    group.add(rearLightL);

    const rearLightR = new THREE.Mesh(lightGeometry, rearLightMaterial);
    rearLightR.position.set(0.5, 0.25, -1.05);
    group.add(rearLightR);

    // Espelhos
    const mirrorGeometry = new THREE.BoxGeometry(0.05, 0.15, 0.2);
    const mirrorMaterial = new THREE.MeshStandardMaterial({ color, roughness: 0.3, metalness: 0.7 });

    const mirrorL = new THREE.Mesh(mirrorGeometry, mirrorMaterial);
    mirrorL.position.set(-0.65, 0.6, 0.1);
    group.add(mirrorL);

    const mirrorR = new THREE.Mesh(mirrorGeometry, mirrorMaterial);
    mirrorR.position.set(0.65, 0.6, 0.1);
    group.add(mirrorR);

    // Detalhe: linha lateral
    const lineGeometry = new THREE.BoxGeometry(2, 0.03, 0.03);
    const lineMaterial = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0,
      metalness: 1,
      emissive: '#ffffff',
      emissiveIntensity: 0.3,
    });

    const line = new THREE.Mesh(lineGeometry, lineMaterial);
    line.position.set(0, 0.1, 0.57);
    group.add(line);

    return group;
  };

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      scale={scale}
      dispose={null}
    >
      <primitive object={createCarGeometry()} />
    </group>
  );
}