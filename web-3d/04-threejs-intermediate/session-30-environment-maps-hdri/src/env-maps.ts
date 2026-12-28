import * as THREE from "three";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";
import { EXRLoader } from "three/examples/jsm/loaders/EXRLoader.js";

/** Environment map utilities for PBR lighting. */

/** Load an HDRI file as equirectangular environment. */
export async function loadHDRI(
  url: string,
  renderer: THREE.WebGLRenderer
): Promise<THREE.Texture> {
  const loader = new RGBELoader();
  const texture = await loader.loadAsync(url);
  texture.mapping = THREE.EquirectangularReflectionMapping;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envMap = pmrem.fromEquirectangular(texture).texture;
  texture.dispose();
  pmrem.dispose();

  return envMap;
}

/** Create a procedural environment map using RoomEnvironment. */
export function createRoomEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new (class extends THREE.Scene {
    constructor() {
      super();
      this.background = new THREE.Color(0x334455);
      // Simple room with colored panels
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(50, 50, 50),
        new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true })
      );
      // Add vertex colors for gradient
      const pos = box.geometry.attributes.position;
      const colors: number[] = [];
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i) / 25 + 1; // -1 to 1
        const t = (y + 1) / 2;
        const c = new THREE.Color().setHSL(0.6 - t * 0.1, 0.4, 0.1 + t * 0.3);
        colors.push(c.r, c.g, c.b);
      }
      box.geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
      box.material.vertexColors = true;
      this.add(box);
    }
  })();

  const envMap = pmrem.fromScene(envScene, 0.04).texture;
  pmrem.dispose();
  return envMap;
}

/** Load EXR environment map. */
export async function loadEXR(
  url: string,
  renderer: THREE.WebGLRenderer
): Promise<THREE.Texture> {
  const loader = new EXRLoader();
  const texture = await loader.loadAsync(url);
  texture.mapping = THREE.EquirectangularReflectionMapping;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envMap = pmrem.fromEquirectangular(texture).texture;
  texture.dispose();
  pmrem.dispose();

  return envMap;
}

/** Create a gradient environment map (procedural, no file). */
export function createGradientEnvironment(
  renderer: THREE.WebGLRenderer,
  topColor = 0x4488ff,
  bottomColor = 0x111122,
  intensity = 1.0
): THREE.Texture {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  const top = new THREE.Color(topColor);
  const bottom = new THREE.Color(bottomColor);

  for (let y = 0; y < size; y++) {
    const t = y / (size - 1);
    const c = bottom.clone().lerp(top, t);
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      data[idx] = Math.min(255, c.r * 255 * intensity);
      data[idx + 1] = Math.min(255, c.g * 255 * intensity);
      data[idx + 2] = Math.min(255, c.b * 255 * intensity);
      data[idx + 3] = 255;
    }
  }

  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.needsUpdate = true;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envMap = pmrem.fromEquirectangular(tex).texture;
  tex.dispose();
  pmrem.dispose();

  return envMap;
}

/** Apply environment map to scene with intensity control. */
export function applyEnvironment(
  scene: THREE.Scene,
  envMap: THREE.Texture,
  intensity = 1.0
): void {
  scene.environment = envMap;
  scene.environmentIntensity = intensity;
}

/** Create a custom env scene with lights for better reflections. */
export function createCustomEnvScene(): THREE.Scene {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x000000);

  // Bright panels for interesting reflections
  const panels = [
    { pos: [0, 10, 0], rot: [Math.PI / 2, 0, 0], color: 0xffffff, size: [20, 20] },
    { pos: [-10, 0, 0], rot: [0, Math.PI / 2, 0], color: 0xffaa44, size: [10, 10] },
    { pos: [10, 0, 0], rot: [0, -Math.PI / 2, 0], color: 0x4488ff, size: [10, 10] },
    { pos: [0, 0, -10], rot: [0, 0, 0], color: 0x44ff88, size: [10, 10] },
  ];

  for (const p of panels) {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(p.size[0], p.size[1]),
      new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide })
    );
    mesh.position.set(...p.pos);
    mesh.rotation.set(...p.rot);
    envScene.add(mesh);
  }

  return envScene;
}
