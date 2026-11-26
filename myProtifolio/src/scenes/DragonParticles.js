import * as THREE from 'three';

/**
 * GPU-efficient particle field (embers, cyan energy motes, and violet dust)
 * with adaptive density for desktop vs mobile.
 */
export function createDragonParticles(scene, count = 260) {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const speeds = new Float32Array(count);

  const cyan = new THREE.Color(0x00f5ff);
  const violet = new THREE.Color(0x7c3aed);
  const crimson = new THREE.Color(0xe11d48);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 18;
    positions[i3 + 1] = (Math.random() - 0.5) * 12;
    positions[i3 + 2] = (Math.random() - 0.5) * 12 - 1;

    speeds[i] = 0.15 + Math.random() * 0.45;

    const pick = Math.random();
    const col = pick < 0.62 ? cyan : pick < 0.86 ? violet : crimson;
    colors[i3] = col.r;
    colors[i3 + 1] = col.g;
    colors[i3 + 2] = col.b;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 0.055,
    vertexColors: true,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  return {
    update(delta, elapsed, reducedMotion) {
      if (reducedMotion) return;
      const posAttr = geometry.attributes.position;
      const arr = posAttr.array;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        arr[i3 + 1] += speeds[i] * delta * 0.55;
        arr[i3] += Math.sin(elapsed * 0.5 + i) * 0.0018;

        if (arr[i3 + 1] > 6) {
          arr[i3 + 1] = -6;
          arr[i3] = (Math.random() - 0.5) * 18;
        }
      }
      posAttr.needsUpdate = true;
      points.rotation.y = Math.sin(elapsed * 0.08) * 0.08;
    },
    dispose() {
      scene.remove(points);
      geometry.dispose();
      material.dispose();
    },
  };
}
