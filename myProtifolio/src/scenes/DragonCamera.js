import * as THREE from 'three';

/**
 * Manages smooth mouse-responsive camera parallax and subtle cinematic drift.
 */
export function createDragonCamera(aspect, isMobile) {
  const camera = new THREE.PerspectiveCamera(isMobile ? 52 : 44, aspect, 0.1, 100);
  const baseZ = isMobile ? 9.8 : 8.2;
  const baseX = isMobile ? 0 : 1.1;
  const baseY = 0.5;

  camera.position.set(baseX, baseY, baseZ);

  const targetOffset = { x: 0, y: 0 };

  return {
    camera,
    setAspect(newAspect) {
      camera.aspect = newAspect;
      camera.updateProjectionMatrix();
    },
    update(elapsed, mouseX, mouseY, reducedMotion) {
      if (reducedMotion) {
        camera.position.set(baseX, baseY, baseZ);
        camera.lookAt(baseX * 0.45, 0.25, 0);
        return;
      }

      targetOffset.x += (mouseX * 0.55 - targetOffset.x) * 0.04;
      targetOffset.y += (mouseY * 0.35 - targetOffset.y) * 0.04;

      camera.position.x = baseX + targetOffset.x + Math.sin(elapsed * 0.35) * 0.12;
      camera.position.y = baseY - targetOffset.y + Math.cos(elapsed * 0.4) * 0.08;
      camera.position.z = baseZ + Math.sin(elapsed * 0.25) * 0.15;

      camera.lookAt(baseX * 0.45, 0.2, 0);
    },
  };
}
