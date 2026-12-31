import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Helper to create syntax-highlighted code panel textures
function createCodeTexture(title, lines, accentColor) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  // Glass dark background
  ctx.fillStyle = 'rgba(7, 10, 22, 0.88)';
  ctx.fillRect(0, 0, 512, 320);

  // Border & Header bar
  ctx.fillStyle = 'rgba(25, 20, 55, 0.9)';
  ctx.fillRect(0, 0, 512, 36);

  // Window dots
  ctx.fillStyle = '#EF4444';
  ctx.beginPath(); ctx.arc(18, 18, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath(); ctx.arc(36, 18, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#10B981';
  ctx.beginPath(); ctx.arc(54, 18, 5, 0, Math.PI * 2); ctx.fill();

  // Title text
  ctx.font = 'bold 12px "JetBrains Mono", monospace';
  ctx.fillStyle = accentColor;
  ctx.fillText(title, 76, 22);

  // Code lines
  ctx.font = '13px "JetBrains Mono", monospace';
  lines.forEach((l, i) => {
    ctx.fillStyle = l.color;
    ctx.fillText(l.text, 24, 70 + i * 28);
  });

  return new THREE.CanvasTexture(canvas);
}

export default function FloatingCodePanels() {
  const panel1Ref = useRef();
  const panel2Ref = useRef();
  const panel3Ref = useRef();
  const panel4Ref = useRef();

  // Textures for 4 Panels
  const texture1 = useMemo(() => createCodeTexture('Java • SpringBootController.java', [
    { text: '@RestController @RequestMapping("/api/nexus")', color: '#C084FC' },
    { text: 'public class DeveloperController {', color: '#38BDF8' },
    { text: '    @Autowired private NeuralService ai;', color: '#FCD34D' },
    { text: '    @GetMapping("/status")', color: '#4ADE80' },
    { text: '    public ResponseEntity<Metrics> get() {', color: '#38BDF8' },
    { text: '        return ResponseEntity.ok(ai.metrics());', color: '#F472B6' },
    { text: '    }', color: '#38BDF8' },
    { text: '}', color: '#38BDF8' }
  ], '#8B2CFF'), []);

  const texture2 = useMemo(() => createCodeTexture('React • HeroWorkspace.jsx', [
    { text: 'import React, { useState } from "react";', color: '#C084FC' },
    { text: 'export function Workspace3D() {', color: '#38BDF8' },
    { text: '  const [active, setActive] = useState(true);', color: '#FCD34D' },
    { text: '  return (', color: '#38BDF8' },
    { text: '    <Canvas camera={{ fov: 45 }}>', color: '#4ADE80' },
    { text: '      <HolographicCore />', color: '#00D9FF' },
    { text: '    </Canvas>', color: '#4ADE80' },
    { text: '  );', color: '#38BDF8' },
    { text: '}', color: '#38BDF8' }
  ], '#00D9FF'), []);

  const texture3 = useMemo(() => createCodeTexture('Python • NeuralEngine.py', [
    { text: 'import torch, transformers', color: '#C084FC' },
    { text: 'class NexusAI(torch.nn.Module):', color: '#38BDF8' },
    { text: '    def __init__(self, d_model=512):', color: '#FCD34D' },
    { text: '        super().__init__()', color: '#4ADE80' },
    { text: '        self.transformer = Transformer()', color: '#38BDF8' },
    { text: '    def forward(self, x):', color: '#FCD34D' },
    { text: '        return self.transformer(x)', color: '#22D3EE' }
  ], '#F59E0B'), []);

  const texture4 = useMemo(() => createCodeTexture('Database • MySQL Schema', [
    { text: 'CREATE TABLE developers (', color: '#C084FC' },
    { text: '    id INT PRIMARY KEY AUTO_INCREMENT,', color: '#38BDF8' },
    { text: '    name VARCHAR(100) NOT NULL,', color: '#FCD34D' },
    { text: '    stack JSON,', color: '#4ADE80' },
    { text: '    experience_years DECIMAL(3,1),', color: '#F472B6' },
    { text: '    status ENUM("ACTIVE", "SCALING")', color: '#22D3EE' },
    { text: ');', color: '#38BDF8' }
  ], '#10B981'), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (panel1Ref.current) {
      panel1Ref.current.position.y = 0.8 + Math.sin(t * 1.4) * 0.08;
      panel1Ref.current.rotation.y = -0.35 + Math.sin(t * 0.7) * 0.04;
    }
    if (panel2Ref.current) {
      panel2Ref.current.position.y = -0.4 + Math.cos(t * 1.3) * 0.07;
      panel2Ref.current.rotation.y = 0.4 + Math.cos(t * 0.6) * 0.04;
    }
    if (panel3Ref.current) {
      panel3Ref.current.position.y = 0.4 + Math.sin(t * 1.6 + 1) * 0.09;
      panel3Ref.current.rotation.y = 0.65 + Math.sin(t * 0.8) * 0.05;
    }
    if (panel4Ref.current) {
      panel4Ref.current.position.y = -0.7 + Math.cos(t * 1.5 + 2) * 0.08;
      panel4Ref.current.rotation.y = -0.55 + Math.cos(t * 0.9) * 0.05;
    }
  });

  return (
    <group>
      {/* Panel 1: Top Left */}
      <group ref={panel1Ref} position={[-1.75, 0.8, -0.4]} scale={0.75}>
        <mesh>
          <planeGeometry args={[1.45, 0.9]} />
          <meshBasicMaterial map={texture1} transparent opacity={0.92} side={THREE.DoubleSide} />
        </mesh>
        <lineSegments>
          <edgesGeometry args={[new THREE.PlaneGeometry(1.46, 0.91)]} />
          <lineBasicMaterial color="#8B2CFF" linewidth={2} />
        </lineSegments>
      </group>

      {/* Panel 2: Bottom Right */}
      <group ref={panel2Ref} position={[1.85, -0.4, 0.2]} scale={0.75}>
        <mesh>
          <planeGeometry args={[1.45, 0.9]} />
          <meshBasicMaterial map={texture2} transparent opacity={0.92} side={THREE.DoubleSide} />
        </mesh>
        <lineSegments>
          <edgesGeometry args={[new THREE.PlaneGeometry(1.46, 0.91)]} />
          <lineBasicMaterial color="#00D9FF" linewidth={2} />
        </lineSegments>
      </group>

      {/* Panel 3: Top Right */}
      <group ref={panel3Ref} position={[1.5, 0.4, -0.8]} scale={0.7}>
        <mesh>
          <planeGeometry args={[1.4, 0.85]} />
          <meshBasicMaterial map={texture3} transparent opacity={0.92} side={THREE.DoubleSide} />
        </mesh>
        <lineSegments>
          <edgesGeometry args={[new THREE.PlaneGeometry(1.41, 0.86)]} />
          <lineBasicMaterial color="#A855F7" linewidth={2} />
        </lineSegments>
      </group>

      {/* Panel 4: Bottom Left */}
      <group ref={panel4Ref} position={[-1.6, -0.7, 0.5]} scale={0.7}>
        <mesh>
          <planeGeometry args={[1.4, 0.85]} />
          <meshBasicMaterial map={texture4} transparent opacity={0.92} side={THREE.DoubleSide} />
        </mesh>
        <lineSegments>
          <edgesGeometry args={[new THREE.PlaneGeometry(1.41, 0.86)]} />
          <lineBasicMaterial color="#00D9FF" linewidth={2} />
        </lineSegments>
      </group>
    </group>
  );
}
