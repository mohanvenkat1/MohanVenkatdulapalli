import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { createDragonLighting } from './DragonLighting';
import { createDragonParticles } from './DragonParticles';
import { createDragonCamera } from './DragonCamera';
import { createDragonModel } from './DragonModel';
import { useReducedMotion, useDeviceCapabilities } from '../hooks/useSystemCapabilities';

function isWebGLSupported() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * DragonScene
 * Full-screen WebGL 3D scene featuring the Cybernetic Dragon,
 * volumetric-style lighting, atmospheric fog, particles, and mouse-tracking camera.
 * Gracefully degrades to a sleek static holographic fallback if WebGL fails.
 */
export function DragonScene({ mousePos }) {
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [webglAvailable] = useState(() => isWebGLSupported());

  const reducedMotion = useReducedMotion();
  const { isMobile, dpr, particleCount } = useDeviceCapabilities();

  useEffect(() => {
    mouseRef.current = mousePos;
  }, [mousePos]);

  useEffect(() => {
    if (!webglAvailable) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    let rafId;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const cameraCtrl = createDragonCamera(width / height, isMobile);
    const lighting = createDragonLighting(scene);
    const particles = createDragonParticles(scene, particleCount);
    const dragon = createDragonModel(scene, isMobile);

    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const { x, y } = mouseRef.current;

      lighting.update(elapsed, reducedMotion);
      particles.update(delta, elapsed, reducedMotion);
      dragon.update(elapsed, x, y, reducedMotion, delta);
      cameraCtrl.update(elapsed, x, y, reducedMotion);

      renderer.render(scene, cameraCtrl.camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      cameraCtrl.setAspect(w / h);
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(rafId);
      dragon.dispose();
      particles.dispose();
      lighting.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglAvailable, isMobile, dpr, particleCount, reducedMotion]);

  if (!webglAvailable) {
    return (
      <div
        className="absolute inset-0 pointer-events-none flex items-center justify-end pr-12 opacity-60"
        aria-hidden="true"
      >
        <div className="w-[420px] h-[420px] rounded-full border border-cyan-500/20 bg-radial from-cyan-500/10 via-violet-600/10 to-transparent blur-xl" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}

export default DragonScene;
