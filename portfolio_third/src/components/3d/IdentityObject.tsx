import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Theme } from '../../hooks/useTheme';

interface IdentityObjectProps {
  theme: Theme;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

/**
 * Generates a crisp high-DPI CanvasTexture for the central PMS medallion
 * without relying on external font CDN fetches.
 */
function createMonogramTexture(theme: Theme): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const isDark = theme === 'dark';
    ctx.clearRect(0, 0, size, size);

    // Subtle radial medallion backdrop
    const grad = ctx.createRadialGradient(256, 256, 24, 256, 256, 236);
    if (isDark) {
      grad.addColorStop(0, '#172844');
      grad.addColorStop(1, '#0b1220');
    } else {
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(1, '#e2e8f0');
    }

    ctx.beginPath();
    ctx.arc(256, 256, 232, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // Precision outer ring
    ctx.lineWidth = 6;
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.beginPath();
    ctx.arc(256, 256, 224, 0, Math.PI * 2);
    ctx.stroke();

    // Inner dashed calibration ring
    ctx.save();
    ctx.setLineDash([10, 12]);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = isDark ? 'rgba(45, 212, 191, 0.55)' : 'rgba(13, 148, 136, 0.55)';
    ctx.beginPath();
    ctx.arc(256, 256, 194, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Crisp "PMS" monogram
    ctx.fillStyle = isDark ? '#f8fafc' : '#0b1220';
    ctx.font = '700 124px Inter, system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('PMS', 256, 250);

    // Subtle engineering subtitle
    ctx.fillStyle = isDark ? '#2dd4bf' : '#0d9488';
    ctx.font = '600 22px monospace';
    ctx.fillText('PY · FULL-STACK · AI', 256, 336);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function IdentityObject({ theme, pointerRef }: IdentityObjectProps) {
  const rootRef = useRef<THREE.Group>(null);
  const outerCageRef = useRef<THREE.Mesh>(null);
  const innerOctaRef = useRef<THREE.Mesh>(null);

  const monogramTexture = useMemo(() => createMonogramTexture(theme), [theme]);

  const colors = useMemo(
    () => ({
      primary: theme === 'dark' ? '#38bdf8' : '#0284c7',
      secondary: theme === 'dark' ? '#2dd4bf' : '#0d9488',
      coreFill: theme === 'dark' ? '#101a2b' : '#e2e8f0',
    }),
    [theme],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      // Smooth perspective tilt responding gently to pointer movement
      const targetX = pointerRef.current.y * 0.22;
      const targetY = pointerRef.current.x * 0.34;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, dt * 3.5);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetY, dt * 3.5);
      rootRef.current.position.y = Math.sin(t * 1.1) * 0.06;
    }

    if (outerCageRef.current) {
      outerCageRef.current.rotation.y += dt * 0.22;
      outerCageRef.current.rotation.z += dt * 0.08;
    }

    if (innerOctaRef.current) {
      innerOctaRef.current.rotation.y -= dt * 0.32;
      innerOctaRef.current.rotation.x += dt * 0.14;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Central double-sided PMS architectural medallion */}
      <mesh position={[0, 0, 0.04]}>
        <circleGeometry args={[0.88, 64]} />
        <meshBasicMaterial map={monogramTexture} transparent />
      </mesh>
      <mesh position={[0, 0, -0.04]} rotation={[0, Math.PI, 0]}>
        <circleGeometry args={[0.88, 64]} />
        <meshBasicMaterial map={monogramTexture} transparent />
      </mesh>

      {/* Precision metallic collar framing the PMS core */}
      <mesh>
        <torusGeometry args={[0.9, 0.028, 16, 72]} />
        <meshStandardMaterial
          color={colors.primary}
          metalness={0.65}
          roughness={0.25}
          emissive={colors.primary}
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Outer geometric icosahedral wireframe cage */}
      <mesh ref={outerCageRef}>
        <icosahedronGeometry args={[1.38, 0]} />
        <meshStandardMaterial
          color={colors.primary}
          wireframe
          transparent
          opacity={theme === 'dark' ? 0.32 : 0.42}
        />
      </mesh>

      {/* Subtle counter-rotating inner polyhedral frame */}
      <mesh ref={innerOctaRef}>
        <octahedronGeometry args={[1.15, 0]} />
        <meshStandardMaterial
          color={colors.secondary}
          wireframe
          transparent
          opacity={theme === 'dark' ? 0.25 : 0.34}
        />
      </mesh>
    </group>
  );
}
