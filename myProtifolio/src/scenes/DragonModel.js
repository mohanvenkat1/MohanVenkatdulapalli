import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

/**
 * Builds an original, articulated 3D cybernetic dragon inspired by dark-blue
 * armored aesthetics, with glowing eyes, sweeping wings, spine fins, tail,
 * and rotating holographic energy rings.
 * Also supports loading a custom /models/dragon.glb if placed in public/models/dragon.glb.
 */
function buildProceduralDragon() {
  const root = new THREE.Group();

  // Materials
  const armorMat = new THREE.MeshStandardMaterial({
    color: 0x0a1633,
    metalness: 0.78,
    roughness: 0.28,
  });

  const darkScaleMat = new THREE.MeshStandardMaterial({
    color: 0x050b1c,
    metalness: 0.85,
    roughness: 0.22,
  });

  const cyanGlowMat = new THREE.MeshStandardMaterial({
    color: 0x00f5ff,
    emissive: 0x00f5ff,
    emissiveIntensity: 1.8,
    metalness: 0.3,
    roughness: 0.2,
  });

  const crimsonEyeMat = new THREE.MeshStandardMaterial({
    color: 0xff1e4d,
    emissive: 0xe11d48,
    emissiveIntensity: 3.2,
    roughness: 0.1,
  });

  const wingMembraneMat = new THREE.MeshStandardMaterial({
    color: 0x09183b,
    emissive: 0x003366,
    emissiveIntensity: 0.45,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    metalness: 0.4,
    roughness: 0.35,
  });

  // ── 1. HOLOGRAPHIC ENERGY RINGS (Behind Dragon) ──
  const ringsGroup = new THREE.Group();
  ringsGroup.position.set(0, 0.3, -1.6);

  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(2.65, 0.018, 12, 96),
    new THREE.MeshBasicMaterial({ color: 0x00f5ff, transparent: true, opacity: 0.35 })
  );
  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.15, 0.014, 12, 84),
    new THREE.MeshBasicMaterial({ color: 0x7c3aed, transparent: true, opacity: 0.38 })
  );
  const ring3 = new THREE.Mesh(
    new THREE.TorusGeometry(3.15, 0.01, 10, 96),
    new THREE.MeshBasicMaterial({ color: 0xe11d48, transparent: true, opacity: 0.22 })
  );
  ringsGroup.add(ring1, ring2, ring3);
  root.add(ringsGroup);

  // ── 2. TORSO & CORE ──
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const chestMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 1), armorMat);
  chestMesh.scale.set(0.95, 1.25, 1.15);
  chestMesh.position.set(0, 0.1, 0);
  bodyGroup.add(chestMesh);

  // Glowing chest core crystal
  const coreCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), cyanGlowMat);
  coreCrystal.position.set(0, 0.15, 0.88);
  coreCrystal.scale.set(0.8, 1.3, 0.5);
  bodyGroup.add(coreCrystal);

  // Lower abdomen plates
  for (let i = 0; i < 4; i++) {
    const plate = new THREE.Mesh(new THREE.ConeGeometry(0.65 - i * 0.1, 0.6, 6), darkScaleMat);
    plate.rotation.x = Math.PI;
    plate.position.set(0, -0.55 - i * 0.36, -0.1 - i * 0.14);
    bodyGroup.add(plate);
  }

  // ── 3. ARTICULATED NECK & HEAD ──
  const neckGroup = new THREE.Group();
  neckGroup.position.set(0, 0.95, 0.2);
  bodyGroup.add(neckGroup);

  for (let i = 0; i < 5; i++) {
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.36 - i * 0.03, 0.42 - i * 0.03, 0.42, 7), armorMat);
    seg.position.set(0, i * 0.32, Math.sin(i * 0.4) * 0.25);
    seg.rotation.x = 0.25 - i * 0.08;
    neckGroup.add(seg);

    // Dorsal spine fin
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.42, 4), i % 2 === 0 ? cyanGlowMat : darkScaleMat);
    fin.position.set(0, i * 0.32 + 0.08, Math.sin(i * 0.4) * 0.25 - 0.38);
    fin.rotation.x = -0.8;
    neckGroup.add(fin);
  }

  // Head group (tracks mouse subtly)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.65, 0.38);
  neckGroup.add(headGroup);

  // Cranium
  const skull = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 1), darkScaleMat);
  skull.scale.set(0.95, 0.8, 1.35);
  headGroup.add(skull);

  // Upper Snout
  const snout = new THREE.Mesh(new THREE.ConeGeometry(0.36, 1.05, 5), armorMat);
  snout.rotation.x = Math.PI / 2;
  snout.position.set(0, -0.04, 0.72);
  headGroup.add(snout);

  // Lower Jaw
  const jaw = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.85, 4), darkScaleMat);
  jaw.rotation.x = Math.PI / 2 + 0.14;
  jaw.position.set(0, -0.24, 0.62);
  headGroup.add(jaw);

  // Swept-back Dragon Horns
  [-1, 1].forEach((side) => {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.11, 1.25, 5), armorMat);
    horn.position.set(side * 0.34, 0.42, -0.45);
    horn.rotation.x = -0.95;
    horn.rotation.z = -side * 0.32;
    headGroup.add(horn);

    const hornTip = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.55, 4), cyanGlowMat);
    hornTip.position.set(side * 0.52, 0.68, -0.95);
    hornTip.rotation.x = -1.05;
    hornTip.rotation.z = -side * 0.36;
    headGroup.add(hornTip);

    // Glowing Crimson Dragon Eyes
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), crimsonEyeMat);
    eye.scale.set(0.7, 0.55, 1.4);
    eye.position.set(side * 0.25, 0.08, 0.44);
    headGroup.add(eye);
  });

  // ── 4. LARGE ARTICULATED WINGS ──
  const buildWing = (side) => {
    const wingPivot = new THREE.Group();
    wingPivot.position.set(side * 0.75, 0.75, -0.15);

    // Primary shoulder spar
    const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 1.9, 6), armorMat);
    upperArm.rotation.z = -side * 1.15;
    upperArm.rotation.y = side * 0.2;
    upperArm.position.set(side * 0.85, 0.35, -0.15);
    wingPivot.add(upperArm);

    // Outer wing spar
    const foreArm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.07, 2.3, 6), darkScaleMat);
    foreArm.rotation.z = -side * 1.75;
    foreArm.position.set(side * 2.55, 0.25, -0.35);
    wingPivot.add(foreArm);

    // Glowing wing rib struts
    const ribAngles = [0.4, 0.9, 1.4];
    ribAngles.forEach((ang, idx) => {
      const rib = new THREE.Mesh(
        new THREE.CylinderGeometry(0.02, 0.035, 2.1 - idx * 0.25, 5),
        idx === 0 ? cyanGlowMat : armorMat
      );
      rib.position.set(side * (1.7 + idx * 0.3), -0.35 - idx * 0.25, -0.28);
      rib.rotation.z = -side * ang;
      wingPivot.add(rib);
    });

    // Wing Energy Membrane (custom triangle fan)
    const memGeom = new THREE.BufferGeometry();
    const vertices = new Float32Array([
      0, 0, 0,
      side * 1.65, 0.7, -0.2,
      side * 3.55, -0.1, -0.45,

      0, 0, 0,
      side * 3.55, -0.1, -0.45,
      side * 2.4, -1.25, -0.35,

      0, 0, 0,
      side * 2.4, -1.25, -0.35,
      side * 0.9, -1.4, -0.2,
    ]);
    memGeom.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
    memGeom.computeVertexNormals();

    const membrane = new THREE.Mesh(memGeom, wingMembraneMat);
    wingPivot.add(membrane);

    return wingPivot;
  };

  const leftWing = buildWing(-1);
  const rightWing = buildWing(1);
  bodyGroup.add(leftWing, rightWing);

  // ── 5. SWEEPING TAIL ──
  const tailSegments = [];
  const tailRoot = new THREE.Group();
  tailRoot.position.set(0, -1.65, -0.5);
  bodyGroup.add(tailRoot);

  let parentNode = tailRoot;
  for (let i = 0; i < 6; i++) {
    const segGroup = new THREE.Group();
    segGroup.position.set(0, -0.32, -0.28);
    const mesh = new THREE.Mesh(
      new THREE.ConeGeometry(0.26 - i * 0.035, 0.55, 5),
      i === 5 ? cyanGlowMat : darkScaleMat
    );
    mesh.rotation.x = Math.PI + 0.4;
    segGroup.add(mesh);
    parentNode.add(segGroup);
    tailSegments.push(segGroup);
    parentNode = segGroup;
  }

  return {
    group: root,
    update(elapsed, mouseX, mouseY, reducedMotion) {
      if (reducedMotion) return;

      // Slow breathing
      bodyGroup.position.y = Math.sin(elapsed * 1.2) * 0.09;
      coreCrystal.scale.setScalar(0.95 + Math.sin(elapsed * 2.4) * 0.12);

      // Subtle mouse-responsive head orientation
      const targetHeadY = mouseX * 0.35;
      const targetHeadX = -mouseY * 0.22;
      headGroup.rotation.y += (targetHeadY - headGroup.rotation.y) * 0.06;
      headGroup.rotation.x += (targetHeadX - headGroup.rotation.x) * 0.06;

      // Subtle wing undulation
      const flap = Math.sin(elapsed * 1.15) * 0.12;
      leftWing.rotation.y = 0.22 + flap;
      rightWing.rotation.y = -0.22 - flap;
      leftWing.rotation.z = Math.sin(elapsed * 1.15) * 0.05;
      rightWing.rotation.z = -Math.sin(elapsed * 1.15) * 0.05;

      // Tail sway
      tailSegments.forEach((seg, idx) => {
        seg.rotation.y = Math.sin(elapsed * 1.4 - idx * 0.45) * 0.12;
      });

      // Holographic rings rotation
      ring1.rotation.z = elapsed * 0.18;
      ring1.rotation.x = Math.sin(elapsed * 0.3) * 0.2;
      ring2.rotation.z = -elapsed * 0.24;
      ring2.rotation.y = Math.cos(elapsed * 0.25) * 0.25;
      ring3.rotation.z = elapsed * 0.1;
    },
    dispose() {
      root.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
    },
  };
}

/**
 * Loads /models/dragon.glb if available, otherwise falls back cleanly
 * to the procedural 3D cybernetic dragon.
 */
export function createDragonModel(scene, isMobile, onReady) {
  const container = new THREE.Group();
  container.position.set(isMobile ? 0 : 1.75, isMobile ? 0.3 : -0.15, 0);
  container.scale.setScalar(isMobile ? 0.68 : 0.92);
  scene.add(container);

  let activeModel = buildProceduralDragon();
  container.add(activeModel.group);

  // Check if an optional custom GLB model is provided at /models/dragon.glb
  const loader = new GLTFLoader();
  fetch('./models/dragon.glb', { method: 'HEAD' })
    .then((res) => {
      if (!res.ok) throw new Error('No external GLB model');
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('text/html')) throw new Error('HTML fallback');

      loader.load(
        './models/dragon.glb',
        (gltf) => {
          container.remove(activeModel.group);
          activeModel.dispose();

          const glbGroup = gltf.scene;
          glbGroup.scale.setScalar(1.4);
          container.add(glbGroup);

          const mixer = gltf.animations?.length ? new THREE.AnimationMixer(glbGroup) : null;
          if (mixer && gltf.animations[0]) {
            mixer.clipAction(gltf.animations[0]).play();
          }

          activeModel = {
            group: glbGroup,
            update(elapsed, mouseX, mouseY, reducedMotion, delta) {
              if (reducedMotion) return;
              if (mixer) mixer.update(delta);
              glbGroup.rotation.y += (mouseX * 0.25 - glbGroup.rotation.y) * 0.05;
              glbGroup.position.y = Math.sin(elapsed * 1.1) * 0.1;
            },
            dispose() {
              glbGroup.traverse((obj) => {
                if (obj.geometry) obj.geometry.dispose();
                if (obj.material) {
                  if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
                  else obj.material.dispose();
                }
              });
            },
          };
          if (onReady) onReady('glb');
        },
        undefined,
        () => {
          if (onReady) onReady('procedural');
        }
      );
    })
    .catch(() => {
      if (onReady) onReady('procedural');
    });

  return {
    update(elapsed, mouseX, mouseY, reducedMotion, delta) {
      activeModel.update(elapsed, mouseX, mouseY, reducedMotion, delta);
    },
    dispose() {
      scene.remove(container);
      activeModel.dispose();
    },
  };
}
