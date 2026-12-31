import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import DeveloperWorkspace3D from './DeveloperWorkspace3D';

// Procedural Cosmic Starfield Particles
function Starfield({ count = 1800 }) {
  const pointsRef = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const colorPalette = [
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#A855F7'),
      new THREE.Color('#00D9FF'),
      new THREE.Color('#8B2CFF'),
      new THREE.Color('#2563FF')
    ];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 35;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 25;
      pos[i * 3 + 2] = -5 + (Math.random() - 0.5) * 25;

      const chosenColor = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      col[i * 3] = chosenColor.r;
      col[i * 3 + 1] = chosenColor.g;
      col[i * 3 + 2] = chosenColor.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.012;
      pointsRef.current.rotation.x += delta * 0.004;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={0.85}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

// Camera Mouse Parallax Controller
function ParallaxCamera() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  React.useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.targetX = (e.clientX / window.innerWidth - 0.5) * 1.5;
      mouse.current.targetY = -(e.clientY / window.innerHeight - 0.5) * 1.2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state, delta) => {
    mouse.current.x += (mouse.current.targetX - mouse.current.x) * (delta * 2.5);
    mouse.current.y += (mouse.current.targetY - mouse.current.y) * (delta * 2.5);

    camera.position.x = 0 + mouse.current.x * 0.7;
    camera.position.y = 0.2 + mouse.current.y * 0.4;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function SpaceScene() {
  const [isMobile, setIsMobile] = React.useState(
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      <Canvas
        camera={{ position: isMobile ? [0, 0, 6.2] : [0, 0.2, 5.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <ParallaxCamera />

        {/* Ambient deep space illumination */}
        <ambientLight intensity={0.45} color="#070A16" />

        {/* Key Light: Electric Blue directional light */}
        <directionalLight
          position={[-4, 6, 4]}
          intensity={2.0}
          color="#2563FF"
        />

        {/* Rim Light: Vibrant Neon Purple */}
        <directionalLight
          position={[6, 3, -2]}
          intensity={3.0}
          color="#8B2CFF"
        />

        {/* Fill Light: Cyan point light */}
        <pointLight
          position={[1.5, 2.5, 3]}
          intensity={2.5}
          color="#00D9FF"
          distance={9}
        />

        {/* Soft bottom violet fill */}
        <pointLight
          position={[-2, -3, 2]}
          intensity={1.2}
          color="#A855F7"
          distance={7}
        />

        {/* Starfield Particles */}
        <Starfield />

        {/* Interactive 3D Developer Workspace */}
        <group
          position={isMobile ? [0, -0.4, 0] : [1.35, 0, 0]}
          scale={isMobile ? 0.78 : 0.95}
        >
          <DeveloperWorkspace3D />
        </group>
      </Canvas>
    </div>
  );
}
