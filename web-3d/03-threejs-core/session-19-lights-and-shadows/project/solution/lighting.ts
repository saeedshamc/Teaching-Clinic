import * as THREE from "three";

/** Lighting rig presets and shadow configuration helpers. */

export interface LightRig {
  ambient: THREE.AmbientLight;
  key: THREE.DirectionalLight;
  fill: THREE.DirectionalLight;
  rim: THREE.DirectionalLight;
}

/** Three-point lighting rig — industry standard. */
export function createThreePointRig(scene: THREE.Scene): LightRig {
  const ambient = new THREE.AmbientLight(0xffffff, 0.3);
  scene.add(ambient);

  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(5, 10, 7);
  key.castShadow = true;
  configureShadows(key);
  scene.add(key);

  const fill = new THREE.DirectionalLight(0x88aaff, 0.5);
  fill.position.set(-5, 3, -3);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffaa88, 0.4);
  rim.position.set(0, 4, -8);
  scene.add(rim);

  return { ambient, key, fill, rim };
}

/** Studio lighting — soft, even illumination. */
export function createStudioRig(scene: THREE.Scene): LightRig {
  const ambient = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambient);

  const key = new THREE.DirectionalLight(0xffffff, 1.0);
  key.position.set(3, 8, 5);
  key.castShadow = true;
  configureShadows(key);
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xffffff, 0.6);
  fill.position.set(-3, 5, 5);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffffff, 0.3);
  rim.position.set(0, 6, -5);
  scene.add(rim);

  return { ambient, key, fill, rim };
}

/** Dramatic lighting — high contrast. */
export function createDramaticRig(scene: THREE.Scene): LightRig {
  const ambient = new THREE.AmbientLight(0x223344, 0.15);
  scene.add(ambient);

  const key = new THREE.DirectionalLight(0xffeecc, 2.0);
  key.position.set(8, 12, 4);
  key.castShadow = true;
  configureShadows(key);
  scene.add(key);

  const fill = new THREE.DirectionalLight(0x334466, 0.2);
  fill.position.set(-8, 4, -4);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffaa00, 0.8);
  rim.position.set(0, 6, -10);
  scene.add(rim);

  return { ambient, key, fill, rim };
}

/** Configure shadow map settings for quality/performance balance. */
export function configureShadows(light: THREE.DirectionalLight, size = 2048): void {
  light.shadow.mapSize.set(size, size);
  light.shadow.camera.near = 0.5;
  light.shadow.camera.far = 50;
  light.shadow.camera.left = -15;
  light.shadow.camera.right = 15;
  light.shadow.camera.top = 15;
  light.shadow.camera.bottom = -15;
  light.shadow.bias = -0.0005;
  light.shadow.normalBias = 0.02;
}

/** Add a spotlight with shadow. */
export function addSpotlight(
  scene: THREE.Scene,
  position: [number, number, number],
  target: [number, number, number],
  color = 0xffffff,
  intensity = 1
): THREE.SpotLight {
  const spot = new THREE.SpotLight(color, intensity, 0, Math.PI / 6, 0.5, 1);
  spot.position.set(...position);
  spot.target.position.set(...target);
  spot.castShadow = true;
  spot.shadow.mapSize.set(1024, 1024);
  scene.add(spot, spot.target);
  return spot;
}

/** Add a point light (omni-directional). */
export function addPointLight(
  scene: THREE.Scene,
  position: [number, number, number],
  color = 0xffffff,
  intensity = 1,
  distance = 0
): THREE.PointLight {
  const light = new THREE.PointLight(color, intensity, distance);
  light.position.set(...position);
  scene.add(light);
  return light;
}

/** Calculate optimal shadow camera bounds for a scene. */
export function shadowBoundsForScene(scene: THREE.Scene): { left: number; right: number; top: number; bottom: number } {
  const box = new THREE.Box3();
  scene.traverse(obj => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.computeBoundingBox();
      if (obj.geometry.boundingBox) {
        box.union(obj.geometry.boundingBox.clone().applyMatrix4(obj.matrixWorld));
      }
    }
  });
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z);
  const pad = maxDim * 0.2;
  return {
    left: -maxDim / 2 - pad,
    right: maxDim / 2 + pad,
    top: maxDim / 2 + pad,
    bottom: -maxDim / 2 - pad,
  };
}
