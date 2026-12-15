'use client';

import { ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { MotionConfig } from 'framer-motion';
import { GSAPProvider } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  GSAPProvider.registerPlugin(ScrollTrigger);
}

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <MotionConfig
      transition={{ type: 'spring', stiffness: 100, damping: 30 }}
      reducedMotion="user"
    >
      <GSAPProvider>
        {children}
      </GSAPProvider>
    </MotionConfig>
  );
}

export function R3FProviders({ children }: ProvidersProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
      shadows={false}
      dpr={[1, 2]}
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}
    >
      <color attach="background" args={['#0a0f1a']} />
      <fog attach="fog" args={['#0a0f1a', 1, 100]} />
      {children}
    </Canvas>
  );
}