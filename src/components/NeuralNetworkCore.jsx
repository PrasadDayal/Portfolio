import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function NeuralNetworkCore() {
  const groupRef = useRef();
  const innerCoreRef = useRef();
  const ringsRef = useRef();

  // Generate organic branching node positions
  const [nodes, lines] = useMemo(() => {
    const nodePoints = [
      new THREE.Vector3(0, 0, 0),         // Central nexus
      new THREE.Vector3(-0.8, 0.6, 0.4),  // Branch 1
      new THREE.Vector3(0.9, 0.5, -0.5),  // Branch 2
      new THREE.Vector3(-0.6, -0.7, -0.4),// Branch 3
      new THREE.Vector3(0.7, -0.6, 0.6),  // Branch 4
      new THREE.Vector3(0, 1.1, -0.2),    // Top node
      new THREE.Vector3(0, -1.2, 0.3),    // Bottom node
    ];

    const connections = [
      [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
      [1, 5], [2, 5], [3, 6], [4, 6], [1, 3], [2, 4]
    ];

    return [nodePoints, connections];
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.25;
      groupRef.current.rotation.x = Math.sin(t * 0.7) * 0.1;
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.5;
      innerCoreRef.current.rotation.z += delta * 0.3;
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.z += delta * 0.4;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Crystalline Intelligence Crystal */}
      <group ref={innerCoreRef}>
        <mesh>
          <dodecahedronGeometry args={[0.55, 0]} />
          <meshPhysicalMaterial
            color="#00D9FF"
            transmission={0.88}
            roughness={0.12}
            metalness={0.2}
            ior={1.6}
            transparent
            opacity={0.85}
          />
        </mesh>
        <mesh scale={0.65}>
          <octahedronGeometry args={[0.7, 0]} />
          <meshBasicMaterial
            color="#8B2CFF"
            transparent
            opacity={0.4}
            wireframe
          />
        </mesh>
      </group>

      {/* Neural Nodes */}
      {nodes.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh>
            <sphereGeometry args={[idx === 0 ? 0.22 : 0.12, 16, 16]} />
            <meshBasicMaterial
              color={idx % 2 === 0 ? '#00D9FF' : '#8B2CFF'}
            />
          </mesh>
          {/* Outer glow aura */}
          <mesh scale={1.6}>
            <sphereGeometry args={[idx === 0 ? 0.22 : 0.12, 16, 16]} />
            <meshBasicMaterial
              color={idx % 2 === 0 ? '#00D9FF' : '#A855F7'}
              transparent
              opacity={0.35}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      ))}

      {/* Interconnecting Circuit Pathways */}
      {lines.map(([i, j], idx) => {
        const p1 = nodes[i];
        const p2 = nodes[j];
        const distance = p1.distanceTo(p2);
        const midPoint = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
        const direction = new THREE.Vector3().subVectors(p2, p1);
        const orientation = new THREE.Matrix4();
        orientation.lookAt(p1, p2, new THREE.Vector3(0, 1, 0));
        const rotation = new THREE.Euler().setFromRotationMatrix(orientation);

        return (
          <mesh key={idx} position={midPoint} rotation={rotation}>
            <cylinderGeometry args={[0.015, 0.015, distance, 8]} />
            <meshBasicMaterial
              color={idx % 2 === 0 ? '#8B2CFF' : '#00D9FF'}
              transparent
              opacity={0.65}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        );
      })}

      {/* Orbital Energy Ring */}
      <group ref={ringsRef} rotation={[Math.PI / 3, 0, 0]}>
        <mesh>
          <torusGeometry args={[1.8, 0.012, 16, 64]} />
          <meshBasicMaterial color="#A855F7" transparent opacity={0.5} />
        </mesh>
      </group>
    </group>
  );
}
