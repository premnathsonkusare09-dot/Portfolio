import { useEffect, useState } from 'react';

export interface DeviceCapabilities {
  supportsWebGL: boolean;
  prefersReducedMotion: boolean;
  isCompactViewport: boolean;
  isLowEndDevice: boolean;
  shouldRender3D: boolean;
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl')),
    );
  } catch {
    return false;
  }
}

function detectLowEndDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const cores = typeof nav.hardwareConcurrency === 'number' ? nav.hardwareConcurrency : 4;
  const memory = typeof nav.deviceMemory === 'number' ? nav.deviceMemory : 4;
  return cores <= 2 || memory <= 2;
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [capabilities, setCapabilities] = useState<DeviceCapabilities>(() => {
    if (typeof window === 'undefined') {
      return {
        supportsWebGL: false,
        prefersReducedMotion: false,
        isCompactViewport: false,
        isLowEndDevice: false,
        shouldRender3D: false,
      };
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCompactViewport = window.matchMedia('(max-width: 767px)').matches;
    const supportsWebGL = detectWebGLSupport();
    const isLowEndDevice = detectLowEndDevice();

    return {
      supportsWebGL,
      prefersReducedMotion,
      isCompactViewport,
      isLowEndDevice,
      shouldRender3D: supportsWebGL && !prefersReducedMotion && !isCompactViewport && !isLowEndDevice,
    };
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const viewportQuery = window.matchMedia('(max-width: 767px)');

    const update = () => {
      const prefersReducedMotion = motionQuery.matches;
      const isCompactViewport = viewportQuery.matches;
      const supportsWebGL = detectWebGLSupport();
      const isLowEndDevice = detectLowEndDevice();

      setCapabilities({
        supportsWebGL,
        prefersReducedMotion,
        isCompactViewport,
        isLowEndDevice,
        shouldRender3D: supportsWebGL && !prefersReducedMotion && !isCompactViewport && !isLowEndDevice,
      });
    };

    motionQuery.addEventListener('change', update);
    viewportQuery.addEventListener('change', update);
    return () => {
      motionQuery.removeEventListener('change', update);
      viewportQuery.removeEventListener('change', update);
    };
  }, []);

  return capabilities;
}
