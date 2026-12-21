import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { IdentityObject } from './IdentityObject';
import { OrbitSystem } from './OrbitSystem';
import type { Theme } from '../../hooks/useTheme';

interface HeroSceneProps {
  theme: Theme;
}

export default function HeroScene({ theme }: HeroSceneProps) {
  const pointerRef = useRef({ x: 0, y: 0 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current = { x, y };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  return (
    <div
      className="relative h-[380px] w-full select-none sm:h-[420px] lg:h-[460px]"
      role="img"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive 3D PMS Engineering Universe sculpture"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.45, 9.6], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={theme === 'dark' ? 0.8 : 1.05} />
        <directionalLight position={[4, 6, 5]} intensity={1.15} color="#f8fafc" />
        <pointLight position={[-4, -2, 3]} intensity={0.8} color="#38bdf8" />
        <pointLight position={[3, -3, -2]} intensity={0.6} color="#2dd4bf" />

        <IdentityObject theme={theme} pointerRef={pointerRef} />
        <OrbitSystem theme={theme} />
      </Canvas>
    </div>
  );
}
