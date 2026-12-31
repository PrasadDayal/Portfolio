import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Helper to create project mini card textures
function createWorldTexture(title, tag, color) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 256, 160);

  // Glass backing
  ctx.fillStyle = 'rgba(7, 10, 22, 0.9)';
  if (ctx.roundRect) {
    ctx.roundRect(8, 8, 240, 144, 24);
  } else {
    ctx.rect(8, 8, 240, 144);
  }
  ctx.fill();

  ctx.strokeStyle = color;
  ctx.lineWidth = 6;
  ctx.stroke();

  // Tag
  ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = color;
  ctx.fillText(tag.toUpperCase(), 24, 38);

  // Title
  ctx.font = 'bold 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(title, 24, 76);

  // Sub indicator line
  ctx.fillStyle = '#A7B0CA';
  ctx.font = '12px "JetBrains Mono", monospace';
  ctx.fillText('3D Interactive World', 24, 110);

  // Mini node dots
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(210, 110, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(190, 110, 4, 0, Math.PI * 2); ctx.fill();

  return new THREE.CanvasTexture(canvas);
}

// 1. MahaTourism World
function MahaTourismWorld({ position }) {
  const ref = useRef();
  const texture = useMemo(() => createWorldTexture('MahaTourism', 'Travel Tech', '#10B981'), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(t * 1.5) * 0.08;
      ref.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <group ref={ref} position={position} scale={0.7}>
      <mesh>
        <boxGeometry args={[1.6, 1.0, 0.15]} />
        <meshPhysicalMaterial color="#0A1224" transmission={0.7} roughness={0.2} transparent opacity={0.9} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(1.62, 1.02, 0.16)]} />
        <lineBasicMaterial color="#10B981" linewidth={2} />
      </lineSegments>
      <mesh position={[0, 0, 0.09]}>
        <planeGeometry args={[1.4, 0.88]} />
        <meshBasicMaterial map={texture} transparent blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

// 2. Nexus World (AI RAG)
function NexusWorld({ position }) {
  const ref = useRef();
  const texture = useMemo(() => createWorldTexture('Nexus AI', 'RAG Engine', '#8B2CFF'), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.position.y = position[1] + Math.cos(t * 1.4) * 0.08;
      ref.current.rotation.y -= delta * 0.2;
    }
  });

  return (
    <group ref={ref} position={position} scale={0.7}>
      <mesh>
        <boxGeometry args={[1.6, 1.0, 0.15]} />
        <meshPhysicalMaterial color="#0A1224" transmission={0.7} roughness={0.2} transparent opacity={0.9} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(1.62, 1.02, 0.16)]} />
        <lineBasicMaterial color="#8B2CFF" linewidth={2} />
      </lineSegments>
      <mesh position={[0, 0, 0.09]}>
        <planeGeometry args={[1.4, 0.88]} />
        <meshBasicMaterial map={texture} transparent blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

// 3. Healthcare Management World
function HealthcareWorld({ position }) {
  const ref = useRef();
  const texture = useMemo(() => createWorldTexture('Healthcare', 'Spring Security', '#00D9FF'), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(t * 1.6 + 1) * 0.08;
      ref.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group ref={ref} position={position} scale={0.7}>
      <mesh>
        <boxGeometry args={[1.6, 1.0, 0.15]} />
        <meshPhysicalMaterial color="#0A1224" transmission={0.7} roughness={0.2} transparent opacity={0.9} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(1.62, 1.02, 0.16)]} />
        <lineBasicMaterial color="#00D9FF" linewidth={2} />
      </lineSegments>
      <mesh position={[0, 0, 0.09]}>
        <planeGeometry args={[1.4, 0.88]} />
        <meshBasicMaterial map={texture} transparent blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

// 4. Smart Inventory World
function InventoryWorld({ position }) {
  const ref = useRef();
  const texture = useMemo(() => createWorldTexture('Smart Inventory', 'Warehouse', '#F59E0B'), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.position.y = position[1] + Math.cos(t * 1.5 + 2) * 0.08;
      ref.current.rotation.y -= delta * 0.25;
    }
  });

  return (
    <group ref={ref} position={position} scale={0.7}>
      <mesh>
        <boxGeometry args={[1.6, 1.0, 0.15]} />
        <meshPhysicalMaterial color="#0A1224" transmission={0.7} roughness={0.2} transparent opacity={0.9} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(1.62, 1.02, 0.16)]} />
        <lineBasicMaterial color="#F59E0B" linewidth={2} />
      </lineSegments>
      <mesh position={[0, 0, 0.09]}>
        <planeGeometry args={[1.4, 0.88]} />
        <meshBasicMaterial map={texture} transparent blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

export default function ProjectWorlds3D() {
  return (
    <group>
      <MahaTourismWorld position={[-2.1, 1.1, -0.4]} />
      <NexusWorld position={[2.1, 0.9, 0.3]} />
      <HealthcareWorld position={[-1.9, -1.0, 0.4]} />
      <InventoryWorld position={[2.0, -0.9, -0.5]} />
    </group>
  );
}
