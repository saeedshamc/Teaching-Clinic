import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ---- Instancing demo ------------------------------------------------------
// ONE InstancedMesh = ONE draw call for 50k cubes. Session-35 pattern:
// instanceMatrix updated per-frame with setMatrixAt — still 1 draw call.

const MAX = 50_000;
const canvas = document.getElementById('scene') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050816);

const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
camera.position.set(0, 14, 18);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 0, 0);
controls.maxPolarAngle = Math.PI / 2.1;

// ---------- The grid layout ----------
const GRID = Math.ceil(Math.sqrt(MAX)); // ~224×224
const SPACING = 0.35;
const half = (GRID * SPACING) / 2;

const geo = new THREE.BoxGeometry(0.22, 0.22, 0.22);
const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, metalness: 0.3 });

const mesh = new THREE.InstancedMesh(geo, mat, MAX);
mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
mesh.frustumCulled = false; // instances span the whole grid

// Per-instance color (set once)
const color = new THREE.Color();
for (let i = 0; i < MAX; i++) {
  // gradient by row: deep blue → cyan → violet
  const t = (Math.floor(i / GRID) / GRID);
  color.setHSL(0.55 - t * 0.25, 0.85, 0.45 + (i % GRID) / GRID * 0.2);
  mesh.setColorAt(i, color);
}
if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
scene.add(mesh);

// ---------- Lights ----------
scene.add(new THREE.AmbientLight(0x334155, 1.2));
const key = new THREE.DirectionalLight(0xffffff, 1.8);
key.position.set(10, 20, 10);
scene.add(key);
const rim = new THREE.PointLight(0x818cf8, 60, 60);
rim.position.set(-15, 10, -10);
scene.add(rim);

// ---------- Animation: sine wave across the grid ----------
const dummy = new THREE.Object3D();
let count = MAX;
let speed = 1;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const countEl = document.getElementById('count') as HTMLInputElement;
const speedEl = document.getElementById('speed') as HTMLInputElement;
const countVal = document.getElementById('count-val')!;
const readout = document.getElementById('readout')!;

countEl.addEventListener('input', () => {
  count = Number(countEl.value);
  countVal.textContent = count.toLocaleString();
});
speedEl.addEventListener('input', () => { speed = Number(speedEl.value); });

function updateInstances(t: number) {
  let idx = 0;
  for (let z = 0; z < GRID && idx < count; z++) {
    for (let x = 0; x < GRID && idx < count; x++) {
      const wx = x * SPACING - half;
      const wz = z * SPACING - half;
      // wave height: radial ripple + traveling sine
      const dist = Math.hypot(wx, wz);
      const h = Math.sin(dist * 0.35 - t * 2.2 * speed) * 1.6
              + Math.sin((wx + wz) * 0.4 + t * speed) * 0.5;
      dummy.position.set(wx, h, wz);
      dummy.rotation.set(0, t * 0.2 * speed + dist * 0.05, 0);
      const s = 0.6 + Math.max(0, h) * 0.25;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx++, dummy.matrix);
    }
  }
  mesh.count = idx;
  mesh.instanceMatrix.needsUpdate = true;
}

// ---------- Loop ----------
function resize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', resize);
resize();

const clock = new THREE.Clock();
function tick() {
  requestAnimationFrame(tick);
  const t = clock.getElapsedTime() * (reduced ? 0 : 1);
  updateInstances(t);
  camera.position.x = Math.sin(t * 0.15) * 4;
  controls.update();
  renderer.render(scene, camera);
  if (frames++ % 60 === 0) readout.textContent = `draw calls: 1 · instances: ${mesh.count.toLocaleString()}`;
}
let frames = 0;
tick();
