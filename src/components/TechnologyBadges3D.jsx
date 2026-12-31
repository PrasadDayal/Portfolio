import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createBadgeTexture(label, color, bgGradient) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);

  // Rounded badge background
  ctx.fillStyle = bgGradient;
  if (ctx.roundRect) {
    ctx.roundRect(16, 16, 224, 224, 48);
  } else {
    ctx.rect(16, 16, 224, 224);
  }
  ctx.fill();

  // Border glow
  ctx.strokeStyle = color;
  ctx.lineWidth = 8;
  ctx.stroke();

  // Label text
  ctx.font = 'bold 36px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 128, 128);

  return new THREE.CanvasTexture(canvas);
}

function TechBadge({ position, label, color, speed = 1 }) {
  const ref = useRef();

  const texture = useMemo(() => {
    return createBadgeTexture(label, color, 'rgba(10, 14, 32, 0.85)');
  }, [label, color]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(t * (1.5 * speed) + position[0]) * 0.12;
      ref.current.rotation.y += delta * 0.3;
      ref.current.rotation.x = Math.sin(t * 0.8) * 0.1;
    }
  });

  return (
    <group ref={ref} position={position} scale={0.55}>
      <mesh>
        <boxGeometry args={[0.9, 0.9, 0.18]} />
        <meshPhysicalMaterial
          color="#0B0F1E"
          transmission={0.8}
          roughness={0.2}
          metalness={0.1}
          transparent
          opacity={0.88}
        />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(0.91, 0.91, 0.185)]} />
        <lineBasicMaterial color={color} linewidth={2} />
      </lineSegments>
      <mesh position={[0, 0, 0.1]}>
        <planeGeometry args={[0.75, 0.75]} />
        <meshBasicMaterial map={texture} transparent blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

export default function TechnologyBadges3D() {
  return (
    <group>
      <TechBadge position={[-2.2, 0.1, 0.6]} label="Java" color="#F97316" speed={1.1} />
      <TechBadge position={[2.3, 0.6, -0.4]} label="React" color="#00D9FF" speed={0.9} />
      <TechBadge position={[-1.2, -1.1, -0.5]} label="Spring" color="#22C55E" speed={1.2} />
      <TechBadge position={[1.4, -0.9, 0.7]} label="Python" color="#38BDF8" speed={1.0} />
      <TechBadge position={[-0.3, 1.4, -0.9]} label="JS" color="#FACC15" speed={0.85} />
      <TechBadge position={[0.5, 1.5, 0.5]} label="MySQL" color="#8B2CFF" speed={1.15} />
    </group>
  );
}
