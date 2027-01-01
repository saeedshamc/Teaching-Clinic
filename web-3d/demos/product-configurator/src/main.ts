import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ---- Product configurator ----------------------------------------------
// Procedural "chair" (seat + back + legs + armrests) whose material and
// scale respond to UI selections. Mirrors the capstone-147 state logic.

const BASE_PRICE = 499;
const state = {
  color: '#1a1a1a',
  colorDelta: 0,
  materialDelta: 0,
  roughness: 0.9,
  metalness: 0,
  sizeDelta: 0,
  scale: 1,
};

// ---------- Scene ----------
const container = document.getElementById('scene') as HTMLElement;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b1026);

const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.set(3.2, 2.4, 4.2);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 0.9, 0);
controls.maxPolarAngle = Math.PI / 2 + 0.15;
controls.minDistance = 2.5;
controls.maxDistance = 9;

// Lighting: key + rim + soft fill
scene.add(new THREE.AmbientLight(0x64748b, 0.7));
const key = new THREE.DirectionalLight(0xffffff, 2.2);
key.position.set(4, 6, 4);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
scene.add(key);
const rim = new THREE.DirectionalLight(0x38bdf8, 1.2);
rim.position.set(-4, 3, -3);
scene.add(rim);

// Ground shadow-catcher
const floor = new THREE.Mesh(
  new THREE.CircleGeometry(6, 48),
  new THREE.ShadowMaterial({ opacity: 0.35 })
);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

// ---------- Procedural chair ----------
const chair = new THREE.Group();
const fabricMat = new THREE.MeshStandardMaterial({
  color: state.color,
  roughness: state.roughness,
  metalness: state.metalness,
});
const legMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.8 });

function box(w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  return m;
}

const seat = box(1.6, 0.18, 1.5, fabricMat, 0, 0.85, 0);
const back = box(1.6, 1.1, 0.16, fabricMat, 0, 1.55, -0.67);
back.rotation.x = -0.12;
const armL = box(0.14, 0.5, 1.4, fabricMat, -0.85, 1.25, 0.05);
const armR = box(0.14, 0.5, 1.4, fabricMat, 0.85, 1.25, 0.05);
for (const sx of [-0.7, 0.7]) {
  for (const sz of [-0.6, 0.6]) {
    chair.add(box(0.09, 0.85, 0.09, legMat, sx, 0.42, sz));
  }
}
chair.add(seat, back, armL, armR);
scene.add(chair);

// ---------- UI → state ----------
const priceEl = document.getElementById('price') as HTMLElement;
const toast = document.getElementById('toast') as HTMLElement;

function price(): number {
  return BASE_PRICE + state.colorDelta + state.materialDelta + state.sizeDelta;
}

function refresh() {
  priceEl.textContent = `$${price()}`;
  fabricMat.color.set(state.color);
  fabricMat.roughness = state.roughness;
  fabricMat.metalness = state.metalness;
  chair.scale.setScalar(state.scale);
  const sku = `AURA-${state.color.replace('#', '').toUpperCase()}-${price()}`;
  toast.textContent = `SKU: ${sku}`;
}

document.getElementById('colors')!.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest('.swatch') as HTMLButtonElement | null;
  if (!btn) return;
  document.querySelectorAll('.swatch').forEach((s) => s.setAttribute('aria-pressed', 'false'));
  btn.setAttribute('aria-pressed', 'true');
  state.color = btn.dataset.color!;
  state.colorDelta = Number(btn.dataset.delta);
  refresh();
});

document.getElementById('material')!.addEventListener('change', (e) => {
  const opt = (e.target as HTMLSelectElement).selectedOptions[0];
  state.materialDelta = Number(opt.dataset.delta);
  state.roughness = Number(opt.dataset.rough);
  state.metalness = Number(opt.dataset.metal);
  refresh();
});

document.getElementById('size')!.addEventListener('change', (e) => {
  const opt = (e.target as HTMLSelectElement).selectedOptions[0];
  state.scale = Number(opt.value);
  state.sizeDelta = Number(opt.dataset.delta);
  refresh();
});

document.getElementById('buy')!.addEventListener('click', () => {
  toast.textContent = `Added to cart — $${price()}. Config: ${state.color}`;
});

// ---------- Resize + loop ----------
function resize() {
  const w = container.clientWidth;
  const h = container.clientHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}
window.addEventListener('resize', resize);
resize();

const clock = new THREE.Clock();
function tick() {
  requestAnimationFrame(tick);
  const t = clock.getElapsedTime();
  chair.rotation.y = Math.sin(t * 0.3) * 0.15; // gentle idle sway
  controls.update();
  renderer.render(scene, camera);
}
tick();
refresh();
