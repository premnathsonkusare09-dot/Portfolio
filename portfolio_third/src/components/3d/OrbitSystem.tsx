import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import type { Theme } from '../../hooks/useTheme';

interface OrbitNodeConfig {
  id: string;
  label: string;
  radius: number;
  speed: number;
  phase: number;
  tiltX: number;
  tiltZ: number;
  accent: 'cyan' | 'teal';
}

const ORBIT_NODES: OrbitNodeConfig[] = [
  {
    id: 'python',
    label: 'Python',
    radius: 1.52,
    speed: 0.34,
    phase: 0.2,
    tiltX: 0.38,
    tiltZ: 0.22,
    accent: 'cyan',
  },
  {
    id: 'react',
    label: 'React',
    radius: 1.52,
    speed: 0.34,
    phase: Math.PI + 0.2,
    tiltX: 0.38,
    tiltZ: 0.22,
    accent: 'teal',
  },
  {
    id: 'ai-ml',
    label: 'AI/ML',
    radius: 1.82,
    speed: -0.24,
    phase: 0.9,
    tiltX: -0.45,
    tiltZ: 0.35,
    accent: 'teal',
  },
  {
    id: 'apis',
    label: 'APIs',
    radius: 1.82,
    speed: -0.24,
    phase: Math.PI + 0.9,
    tiltX: -0.45,
    tiltZ: 0.35,
    accent: 'cyan',
  },
  {
    id: 'databases',
    label: 'Databases',
    radius: 2.08,
    speed: 0.19,
    phase: 2.1,
    tiltX: 0.16,
    tiltZ: -0.48,
    accent: 'cyan',
  },
  {
    id: 'genai',
    label: 'Generative AI',
    radius: 2.08,
    speed: 0.19,
    phase: Math.PI + 2.1,
    tiltX: 0.16,
    tiltZ: -0.48,
    accent: 'teal',
  },
];

interface OrbitRingMeta {
  radius: number;
  tiltX: number;
  tiltZ: number;
}

const ORBIT_RINGS: OrbitRingMeta[] = [
  { radius: 1.52, tiltX: 0.38, tiltZ: 0.22 },
  { radius: 1.82, tiltX: -0.45, tiltZ: 0.35 },
  { radius: 2.08, tiltX: 0.16, tiltZ: -0.48 },
];

interface OrbitNodeMeshProps {
  config: OrbitNodeConfig;
  theme: Theme;
  activeNodeId: string | null;
  setActiveNodeId: (id: string | null) => void;
}

function OrbitNodeMesh({ config, theme, activeNodeId, setActiveNodeId }: OrbitNodeMeshProps) {
  const nodeGroupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const isHovered = activeNodeId === config.id;

  const color = useMemo(() => {
    if (config.accent === 'cyan') {
      return theme === 'dark' ? '#38bdf8' : '#0284c7';
    }
    return theme === 'dark' ? '#2dd4bf' : '#0d9488';
  }, [config.accent, theme]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const angle = config.phase + t * config.speed;

    // Position on tilted elliptical orbit plane
    const localPos = new THREE.Vector3(
      Math.cos(angle) * config.radius,
      0,
      Math.sin(angle) * config.radius,
    );
    localPos.applyEuler(new THREE.Euler(config.tiltX, 0, config.tiltZ));

    if (nodeGroupRef.current) {
      nodeGroupRef.current.position.copy(localPos);
    }
    if (meshRef.current) {
      const dt = Math.min(delta, 0.05);
      meshRef.current.rotation.y += dt * 0.9;
      meshRef.current.rotation.x += dt * 0.5;
      const targetScale = isHovered ? 1.32 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), dt * 8);
    }
  });

  return (
    <group ref={nodeGroupRef}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setActiveNodeId(config.id)}
        onPointerOut={() => setActiveNodeId(null)}
      >
        <octahedronGeometry args={[0.13, 0]} />
        <meshStandardMaterial
          color={color}
          metalness={0.55}
          roughness={0.22}
          emissive={color}
          emissiveIntensity={isHovered ? 0.55 : 0.22}
        />
      </mesh>
      <Html
        position={[0, 0.22, 0]}
        center
        distanceFactor={6.2}
        zIndexRange={[10, 0]}
        style={{ pointerEvents: 'none' }}
      >
        <span
          className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-tight transition-colors ${
            theme === 'dark'
              ? 'border border-sky-400/30 bg-navy-950/85 text-slate-100'
              : 'border border-sky-600/25 bg-white/90 text-slate-900 shadow-sm'
          } ${isHovered ? 'ring-1 ring-[var(--accent-cyan)]' : ''}`}
        >
          {config.label}
        </span>
      </Html>
    </group>
  );
}

interface OrbitSystemProps {
  theme: Theme;
}

export function OrbitSystem({ theme }: OrbitSystemProps) {
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);

  const ringColor = theme === 'dark' ? '#38bdf8' : '#0284c7';

  return (
    <group>
      {ORBIT_RINGS.map((ring, idx) => (
        <mesh
          key={`ring-${ring.radius}-${idx}`}
          rotation={[Math.PI / 2 + ring.tiltX, 0, ring.tiltZ]}
        >
          <torusGeometry args={[ring.radius, 0.009, 12, 120]} />
          <meshBasicMaterial
            color={ringColor}
            transparent
            opacity={theme === 'dark' ? 0.22 : 0.25}
          />
        </mesh>
      ))}

      {ORBIT_NODES.map((node) => (
        <OrbitNodeMesh
          key={node.id}
          config={node}
          theme={theme}
          activeNodeId={activeNodeId}
          setActiveNodeId={setActiveNodeId}
        />
      ))}
    </group>
  );
}
