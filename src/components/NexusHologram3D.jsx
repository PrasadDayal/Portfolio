import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// 3D Neural Brain Hologram
function HolographicBrain() {
  const brainRef = useRef();
  const cubeWireRef = useRef();
  const ringRef = useRef();

  // Create neural point cloud shaped like brain hemispheres
  const [points, connections] = useMemo(() => {
    const pts = [];
    const count = 300;

    for (let i = 0; i < count; i++) {
      // Two ellipsoidal lobes (left and right hemisphere)
      const isLeft = Math.random() > 0.5;
      const xOffset = isLeft ? -0.22 : 0.22;

      // Random spherical distribution deformed into brain shape
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = Math.cbrt(Math.random()) * 0.35;

      const sinPhi = Math.sin(phi);
      const x = r * sinPhi * Math.cos(theta) * 0.85 + xOffset;
      const y = r * sinPhi * Math.sin(theta) * 0.95;
      const z = r * Math.cos(phi) * 1.1;

      pts.push(new THREE.Vector3(x, y, z));
    }

    const flatPts = new Float32Array(pts.length * 3);
    pts.forEach((p, i) => {
      flatPts[i * 3] = p.x;
      flatPts[i * 3 + 1] = p.y;
      flatPts[i * 3 + 2] = p.z;
    });

    return [flatPts, pts];
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (brainRef.current) {
      brainRef.current.rotation.y += delta * 0.45;
      brainRef.current.position.y = 0.55 + Math.sin(t * 2) * 0.05;
    }
    if (cubeWireRef.current) {
      cubeWireRef.current.rotation.x += delta * 0.2;
      cubeWireRef.current.rotation.y += delta * 0.3;
      cubeWireRef.current.position.y = 0.55 + Math.sin(t * 2) * 0.05;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.8;
    }
  });

  return (
    <group position={[0, -0.35, 0]}>
      {/* Floating Holographic Tesseract Cube */}
      <group ref={cubeWireRef} scale={0.78}>
        {/* Glass Outer Cube */}
        <mesh>
          <boxGeometry args={[1.1, 1.1, 1.1]} />
          <meshPhysicalMaterial
            color="#22D3EE"
            transmission={0.9}
            roughness={0.1}
            transparent
            opacity={0.3}
          />
        </mesh>
        {/* Glowing Wireframe Border */}
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(1.105, 1.105, 1.105)]} />
          <lineBasicMaterial color="#22D3EE" linewidth={2} />
        </lineSegments>
      </group>

      {/* Floating Glowing Brain inside Cube */}
      <group ref={brainRef} scale={1.1}>
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={points.length / 3}
              array={points}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.045}
            color="#38BDF8"
            transparent
            opacity={0.95}
            blending={THREE.AdditiveBlending}
          />
        </points>

        {/* Central glowing core sphere */}
        <mesh>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshBasicMaterial
            color="#8B5CF6"
            transparent
            opacity={0.5}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Cybernetic Pedestal Base with Glowing Rings */}
      <group position={[0, -0.25, 0]}>
        {/* Multi-layered metallic cybernetic rings */}
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.85, 0.95, 0.12, 32]} />
          <meshStandardMaterial color="#0A0E22" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.7, 0.8, 0.08, 32]} />
          <meshStandardMaterial color="#161B33" metalness={0.8} roughness={0.3} />
        </mesh>
        
        {/* Concentric Neon Rings */}
        <mesh ref={ringRef} position={[0, 0.09, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.55, 0.02, 16, 40]} />
          <meshBasicMaterial color="#8B5CF6" />
        </mesh>
        <mesh position={[0, 0.09, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.42, 0.015, 16, 40]} />
          <meshBasicMaterial color="#22D3EE" />
        </mesh>

        {/* Vertical Hologram Projector Light Beam */}
        <mesh position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.4, 0.15, 0.8, 24, 1, true]} />
          <meshBasicMaterial
            color="#8B5CF6"
            transparent
            opacity={0.12}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function NexusHologram3D() {
  return (
    <div className="w-full h-56 sm:h-64 relative">
      <Canvas
        camera={{ position: [0, 0.4, 2.6], fov: 42 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[2, 3, 2]} intensity={2.5} color="#22D3EE" />
        <pointLight position={[-2, -1, 1]} intensity={2.0} color="#8B5CF6" />
        <HolographicBrain />
      </Canvas>
    </div>
  );
}
