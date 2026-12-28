import * as THREE from "three";
import { AssetLoader, ProgressBar } from "./asset-loader";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 3, 12);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.5));
const key = new THREE.DirectionalLight(0xffffff, 1);
key.position.set(5, 10, 5);
scene.add(key);

const progressBar = new ProgressBar();
const loader = new AssetLoader();

loader.onProgress = (p) => {
  progressBar.update(p.percent);
};

loader.onError = (url) => {
  console.error("Failed to load:", url);
};

loader.onComplete = () => {
  progressBar.hide();
};

// Try to load a model — use a placeholder if it fails
const MODEL_URL = "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/main/2.0/Avocado/glTF/Avocado.gltf";

async function init() {
  try {
    const model = await loader.loadModel(MODEL_URL);
    model.scale.setScalar(0.1);
    scene.add(model);
  } catch (e) {
    console.warn("Model load failed, using placeholder cube");
    const cube = new THREE.Mesh(
      new THREE.BoxGeometry(2, 2, 2),
      new THREE.MeshStandardMaterial({ color: 0x4488ff })
    );
    scene.add(cube);
  }

  // Also load a procedural texture for ground
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    new THREE.MeshStandardMaterial({ color: 0x334455 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -1;
  ground.receiveShadow = true;
  scene.add(ground);
}

init();

function animate() {
  requestAnimationFrame(animate);
  scene.children.forEach(c => {
    if (c instanceof THREE.Mesh || c instanceof THREE.Group) {
      c.rotation.y += 0.005;
    }
  });
  renderer.render(scene, camera);
}
animate();
