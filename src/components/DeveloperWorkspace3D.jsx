import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import HolographicCore from './HolographicCore';
import FloatingCodePanels from './FloatingCodePanels';
import TechnologyBadges3D from './TechnologyBadges3D';
import OrbitalRings3D from './OrbitalRings3D';

export default function DeveloperWorkspace3D({ position = [0, 0, 0] }) {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 1.2) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Central Holographic Technology Core */}
      <HolographicCore position={[0, 0, 0]} />

      {/* Floating Holographic Code Panels */}
      <FloatingCodePanels />

      {/* Floating Technology 3D Badges */}
      <TechnologyBadges3D />

      {/* Orbital Rings and Traveling Particles */}
      <OrbitalRings3D />
    </group>
  );
}
