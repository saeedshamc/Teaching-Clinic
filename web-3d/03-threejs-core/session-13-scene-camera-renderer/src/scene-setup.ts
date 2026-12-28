/**
 * Camera and scene setup helpers — pure, testable parts of the Three.js scene.
 */
import * as THREE from "three";

export interface SceneConfig {
  background: number;
  fog?: { color: number; near: number; far: number };
  cameraType: "perspective" | "orthographic";
  cameraPosition: [number, number, number];
  lookAt?: [number, number, number];
  fov?: number;
  aspect?: number;
  near?: number;
  far?: number;
}

/** Create a camera from config. */
export function createCamera(config: SceneConfig): THREE.PerspectiveCamera | THREE.OrthographicCamera {
  const aspect = config.aspect ?? 16 / 9;
  if (config.cameraType === "orthographic") {
    const frustum = 10;
    const cam = new THREE.OrthographicCamera(
      (-frustum * aspect) / 2, (frustum * aspect) / 2,
      frustum / 2, -frustum / 2,
      config.near ?? 0.1, config.far ?? 1000
    );
    cam.position.set(...config.cameraPosition);
    cam.lookAt(...(config.lookAt ?? [0, 0, 0]));
    return cam;
  }
  const cam = new THREE.PerspectiveCamera(
    config.fov ?? 75, aspect, config.near ?? 0.1, config.far ?? 1000
  );
  cam.position.set(...config.cameraPosition);
  cam.lookAt(...(config.lookAt ?? [0, 0, 0]));
  return cam;
}

/** Build a scene with background and optional fog. */
export function createScene(config: SceneConfig): THREE.Scene {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(config.background);
  if (config.fog) {
    scene.fog = new THREE.Fog(config.fog.color, config.fog.near, config.fog.far);
  }
  return scene;
}

/** Create the renderer with sane production defaults. */
export function createRenderer(canvas?: HTMLCanvasElement): THREE.WebGLRenderer {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  return renderer;
}

/** Add a ground plane + grid for orientation. */
export function addGround(scene: THREE.Scene): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(20, 20);
  const mat = new THREE.MeshStandardMaterial({ color: 0x334455, roughness: 0.9 });
  const plane = new THREE.Mesh(geo, mat);
  plane.rotation.x = -Math.PI / 2;
  plane.receiveShadow = true;
  scene.add(plane);
  return plane;
}

/** Standard three-point lighting rig. */
export function addLighting(scene: THREE.Scene): void {
  const ambient = new THREE.AmbientLight(0xffffff, 0.3);
  scene.add(ambient);

  const key = new THREE.DirectionalLight(0xffffff, 1.2);
  key.position.set(5, 10, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  scene.add(key);

  const fill = new THREE.DirectionalLight(0x88aaff, 0.4);
  fill.position.set(-5, 3, -5);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffaa88, 0.3);
  rim.position.set(0, 5, -10);
  scene.add(rim);
}
