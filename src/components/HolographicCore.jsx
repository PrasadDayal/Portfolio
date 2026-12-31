import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function HolographicCore({ position = [0, 0, 0] }) {
  const coreRef = useRef();
  const outerCageRef = useRef();
  const innerOctaRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.4;
      coreRef.current.rotation.x = Math.sin(t * 0.8) * 0.15;
      coreRef.current.position.y = position[1] + Math.sin(t * 1.5) * 0.08;
    }
    if (outerCageRef.current) {
      outerCageRef.current.rotation.y -= delta * 0.3;
      outerCageRef.current.rotation.z += delta * 0.2;
    }
    if (innerOctaRef.current) {
      innerOctaRef.current.rotation.x += delta * 0.6;
      innerOctaRef.current.rotation.y -= delta * 0.5;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.9;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x += delta * 0.7;
    }
  });

  return (
    <group ref={coreRef} position={position}>
      {/* Central Glowing Energy Nucleus */}
      <mesh>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshBasicMaterial
          color="#00D9FF"
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Inner Pulsing Plasma Sphere */}
      <mesh scale={0.75}>
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshBasicMaterial
          color="#8B2CFF"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Inner Rotating Octahedron Crystal */}
      <group ref={innerOctaRef}>
        <mesh scale={0.7}>
          <octahedronGeometry args={[0.8, 0]} />
          <meshPhysicalMaterial
            color="#00D9FF"
            transmission={0.9}
            roughness={0.1}
            metalness={0.1}
            ior={1.5}
            transparent
            opacity={0.7}
            side={THREE.DoubleSide}
          />
        </mesh>
        <lineSegments scale={0.71}>
          <edgesGeometry args={[new THREE.OctahedronGeometry(0.8, 0)]} />
          <lineBasicMaterial color="#A855F7" linewidth={2} />
        </lineSegments>
      </group>

      {/* Outer Transparent Glass Tesseract / Icosahedron Cage */}
      <group ref={outerCageRef}>
        <mesh scale={1.25}>
          <icosahedronGeometry args={[0.8, 0]} />
          <meshPhysicalMaterial
            color="#8B2CFF"
            transmission={0.85}
            roughness={0.15}
            thickness={0.8}
            transparent
            opacity={0.4}
            side={THREE.DoubleSide}
          />
        </mesh>
        <lineSegments scale={1.26}>
          <edgesGeometry args={[new THREE.IcosahedronGeometry(0.8, 0)]} />
          <lineBasicMaterial color="#00D9FF" linewidth={2} />
        </lineSegments>
      </group>

      {/* Core Orbital Rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.35, 0.02, 16, 64]} />
        <meshBasicMaterial color="#8B2CFF" transparent opacity={0.8} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[0, Math.PI / 3, Math.PI / 6]}>
        <torusGeometry args={[1.55, 0.015, 16, 64]} />
        <meshBasicMaterial color="#00D9FF" transparent opacity={0.7} />
      </mesh>

      {/* Vertical Holographic Light Projection Cone */}
      <mesh position={[0, -1.2, 0]}>
        <coneGeometry args={[1.2, 2.2, 32, 1, true]} />
        <meshBasicMaterial
          color="#8B2CFF"
          transparent
          opacity={0.15}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
