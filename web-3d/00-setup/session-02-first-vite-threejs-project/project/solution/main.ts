/**
 * First Three.js scene: a spinning cube with orbit controls.
 * Everything here maps 1:1 to the lesson's walkthrough.
 */
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// ── Renderer ────────────────────────────────────────────────────
const container = document.getElementById("app")!;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // cap for perf
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
container.appendChild(renderer.domElement);

// ── Scene & Camera ──────────────────────────────────────────────
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0e14);

const camera = new THREE.PerspectiveCamera(
  45, // fov
  window.innerWidth / window.innerHeight, // aspect
  0.1, // near
  100 // far
);
camera.position.set(3, 2.5, 4);

// ── Controls ────────────────────────────────────────────────────
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.target.set(0, 0.5, 0);

// ── Lights ──────────────────────────────────────────────────────
scene.add(new THREE.AmbientLight(0xffffff, 0.35));
const key = new THREE.DirectionalLight(0xffffff, 1.6);
key.position.set(5, 8, 6);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
scene.add(key);
const rim = new THREE.DirectionalLight(0x88aaff, 0.8);
rim.position.set(-4, 3, -5);
scene.add(rim);

// ── Ground (shadow catcher) ─────────────────────────────────────
const groundGeo = new THREE.CircleGeometry(12, 48);
const groundMat = new THREE.MeshStandardMaterial({
  color: 0x141a26,
  roughness: 0.9,
  metalness: 0.0,
});
const ground = new THREE.Mesh(groundGeo, groundMat);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// ── The cube ────────────────────────────────────────────────────
const cubeGeo = new THREE.BoxGeometry(1.4, 1.4, 1.4);
const cubeMat = new THREE.MeshStandardMaterial({
  color: 0x6ea8fe,
  roughness: 0.35,
  metalness: 0.55,
});
const cube = new THREE.Mesh(cubeGeo, cubeMat);
cube.position.y = 0.7;
cube.castShadow = true;
scene.add(cube);

// ── Helpers (visible in dev; remove for production) ─────────────
scene.add(new THREE.AxesHelper(3));

// ── Animation loop ──────────────────────────────────────────────
const clock = new THREE.Clock();

function tick() {
  const dt = clock.getDelta();
  const t = clock.getElapsedTime();

  cube.rotation.y += dt * 0.8;          // spin on Y
  cube.rotation.x = Math.sin(t * 0.6) * 0.25; // gentle rock on X

  controls.update();                    // required for damping
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
tick();

// ── Responsive resize ───────────────────────────────────────────
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
