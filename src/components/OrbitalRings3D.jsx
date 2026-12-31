import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function OrbitalRings3D() {
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const particlesRef = useRef();

  // Particle positions along ring
  const [particlePositions, particleColors] = useMemo(() => {
    const count = 45;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const colorOptions = [
      new THREE.Color('#8B2CFF'),
      new THREE.Color('#00D9FF'),
      new THREE.Color('#A855F7'),
      new THREE.Color('#2563FF')
    ];

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 2.4 + (Math.random() - 0.5) * 0.4;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.8;
      pos[i * 3 + 2] = Math.sin(angle) * radius * 0.6;

      const c = colorOptions[Math.floor(Math.random() * colorOptions.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return [pos, col];
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.12;
    if (ring2Ref.current) ring2Ref.current.rotation.x -= delta * 0.15;
    if (ring3Ref.current) ring3Ref.current.rotation.y += delta * 0.1;

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <group>
      {/* Ring 1: Purple Elliptical */}
      <group ref={ring1Ref} rotation={[0.5, 0.3, 0.2]}>
        <mesh>
          <torusGeometry args={[2.6, 0.012, 16, 120]} />
          <meshBasicMaterial color="#8B2CFF" transparent opacity={0.65} />
        </mesh>
      </group>

      {/* Ring 2: Cyan Elliptical */}
      <group ref={ring2Ref} rotation={[-0.4, 0.6, -0.3]}>
        <mesh>
          <torusGeometry args={[3.0, 0.01, 16, 120]} />
          <meshBasicMaterial color="#00D9FF" transparent opacity={0.55} />
        </mesh>
      </group>

      {/* Ring 3: Violet Elliptical */}
      <group ref={ring3Ref} rotation={[0.2, -0.5, 0.4]}>
        <mesh>
          <torusGeometry args={[2.2, 0.008, 16, 120]} />
          <meshBasicMaterial color="#A855F7" transparent opacity={0.5} />
        </mesh>
      </group>

      {/* Traveling Neon Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={particleColors.length / 3}
            array={particleColors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.065}
          vertexColors
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
