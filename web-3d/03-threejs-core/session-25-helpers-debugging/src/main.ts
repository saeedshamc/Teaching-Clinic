import * as THREE from "three";
import { createDebugHelpers, FPSCounter, RenderStats, SceneInspector } from "./debug-helpers";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 5, 12);
camera.lookAt(0, 0, 0);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.5));
const key = new THREE.DirectionalLight(0xffffff, 1);
key.position.set(5, 10, 5);
key.castShadow = true;
scene.add(key);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 20),
  new THREE.MeshStandardMaterial({ color: 0x334455 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// Sample objects
const cube = new THREE.Mesh(
  new THREE.BoxGeometry(2, 2, 2),
  new THREE.MeshStandardMaterial({ color: 0x4488ff })
);
cube.position.y = 1;
cube.castShadow = true;
cube.name = "hero-cube";
scene.add(cube);

const helpers = createDebugHelpers(scene);
const fps = new FPSCounter();
const stats = new RenderStats();
const inspector = new SceneInspector();

// Toggle helpers with H key
window.addEventListener("keydown", e => {
  if (e.key === "h") {
    helpers.axes.visible = !helpers.axes.visible;
    helpers.grid.visible = !helpers.grid.visible;
  }
});

function animate() {
  requestAnimationFrame(animate);
  fps.tick();
  stats.update(renderer);
  inspector.update(scene);

  cube.rotation.y += 0.01;
  cube.rotation.x += 0.005;
  renderer.render(scene, camera);
}
animate();
