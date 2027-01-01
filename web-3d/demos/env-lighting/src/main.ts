import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// ---- Environment lighting demo -------------------------------------------
// Procedural IBL: RoomEnvironment → PMREMGenerator → scene.environment.
// Session-30 pattern — no .hdr file, the studio is generated in code.

const canvas = document.getElementById('scene') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b1026);

// ---------- Procedural environment map ----------
const pmrem = new THREE.PMREMGenerator(renderer);
const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environment = envTex;
scene.environmentIntensity = 1.0;

// ---------- PBR spheres to show material response ----------
const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.set(0, 1.2, 6);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 0.8, 0);
controls.autoRotate = true;
controls.autoRotateSpeed = 0.8;

const MATERIALS: Record<string, { color: number; metalness: number; roughness: number }> = {
  chrome:  { color: 0xdbe4ee, metalness: 1.0, roughness: 0.08 },
  gold:    { color: 0xd4a017, metalness: 1.0, roughness: 0.22 },
  ruby:    { color: 0xb91c1c, metalness: 0.1, roughness: 0.15 },
  emerald: { color: 0x059669, metalness: 0.2, roughness: 0.25 },
  carbon:  { color: 0x334155, metalness: 0.85, roughness: 0.4 },
};

const sphereGeo = new THREE.SphereGeometry(0.55, 64, 48);
const spheres: THREE.Mesh[] = [];
const keys = Object.keys(MATERIALS);
keys.forEach((keyName, i) => {
  const { color, metalness, roughness } = MATERIALS[keyName];
  const mat = new THREE.MeshPhysicalMaterial({
    color, metalness, roughness,
    clearcoat: keyName === 'chrome' || keyName === 'gold' ? 0.6 : 0.1,
    clearcoatRoughness: 0.1,
  });
  const m = new THREE.Mesh(sphereGeo, mat);
  const angle = (i / keys.length) * Math.PI * 2;
  m.position.set(Math.cos(angle) * 1.8, 0.8, Math.sin(angle) * 1.8);
  m.userData.key = keyName;
  scene.add(m);
  spheres.push(m);
});

// A non-metal reference sphere
const matte = new THREE.Mesh(
  sphereGeo,
  new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.0, roughness: 0.9 })
);
matte.position.set(0, 0.8, 0);
matte.scale.setScalar(0.7);
scene.add(matte);

// Ground
const floor = new THREE.Mesh(
  new THREE.CircleGeometry(6, 48),
  new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.95, metalness: 0 })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.02;
scene.add(floor);

// ---------- UI ----------
const envEl = document.getElementById('env') as HTMLInputElement;
const roughEl = document.getElementById('rough') as HTMLInputElement;
const envVal = document.getElementById('env-val')!;
const roughVal = document.getElementById('rough-val')!;

function applyEnv() {
  scene.environmentIntensity = Number(envEl.value);
  envVal.textContent = Number(envEl.value).toFixed(2);
}
function applyRough() {
  const r = Number(roughEl.value);
  roughVal.textContent = r.toFixed(2);
  spheres.forEach((s) => {
    const mat = s.material as THREE.MeshPhysicalMaterial;
    // keep per-material base metalness, only change roughness
    mat.roughness = r;
  });
}
envEl.addEventListener('input', applyEnv);
roughEl.addEventListener('input', applyRough);
applyEnv();

document.querySelectorAll<HTMLButtonElement>('.sw').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.sw').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    const { color, metalness } = MATERIALS[btn.dataset.mat!];
    spheres.forEach((s) => {
      const mat = s.material as THREE.MeshPhysicalMaterial;
      mat.color.set(color);
      mat.metalness = metalness;
      mat.roughness = Number(roughEl.value);
    });
  });
});

// ---------- Loop ----------
function resize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', resize);
resize();

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clock = new THREE.Clock();
function tick() {
  requestAnimationFrame(tick);
  const t = clock.getElapsedTime() * (reduced ? 0 : 1);
  // gentle bob so reflections slide across the surface
  spheres.forEach((s, i) => {
    s.position.y = 0.8 + Math.sin(t * 0.9 + i * 1.3) * 0.12;
  });
  controls.update();
  renderer.render(scene, camera);
}
tick();
