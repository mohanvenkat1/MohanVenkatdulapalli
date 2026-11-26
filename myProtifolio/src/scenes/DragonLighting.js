import * as THREE from 'three';

/**
 * Configures dramatic cyberpunk/holographic lighting and exponential fog
 * for the Dragon Core 3D environment.
 */
export function createDragonLighting(scene) {
  scene.fog = new THREE.FogExp2(0x03050a, 0.055);

  const ambientLight = new THREE.AmbientLight(0x0c1938, 1.4);
  scene.add(ambientLight);

  // Key light: Electric Cyan from upper-left
  const cyanKeyLight = new THREE.DirectionalLight(0x00f5ff, 2.4);
  cyanKeyLight.position.set(-6, 7, 6);
  scene.add(cyanKeyLight);

  // Rim light: Crimson Red from behind-right for intimidating silhouette
  const crimsonRimLight = new THREE.SpotLight(0xe11d48, 45, 30, Math.PI / 3, 0.6, 1.5);
  crimsonRimLight.position.set(5, 4, -5);
  scene.add(crimsonRimLight);

  // Fill light: Violet holographic under-glow
  const violetFillLight = new THREE.PointLight(0x7c3aed, 18, 22, 1.6);
  violetFillLight.position.set(0, -3.5, 3);
  scene.add(violetFillLight);

  // Core energy pulse light
  const corePulseLight = new THREE.PointLight(0x00f5ff, 12, 14, 1.8);
  corePulseLight.position.set(0, 0.5, 1.5);
  scene.add(corePulseLight);

  return {
    update(elapsed, reducedMotion) {
      if (reducedMotion) return;
      corePulseLight.intensity = 10 + Math.sin(elapsed * 2.1) * 3.5;
      violetFillLight.intensity = 16 + Math.cos(elapsed * 1.4) * 3;
    },
    dispose() {
      scene.remove(ambientLight, cyanKeyLight, crimsonRimLight, violetFillLight, corePulseLight);
    },
  };
}
