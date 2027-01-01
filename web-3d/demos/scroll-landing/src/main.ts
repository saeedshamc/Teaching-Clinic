import * as THREE from 'three';

// ---- Scroll-driven 3D landing page -------------------------------------
// One normalized "progress" value (0..1) drives camera position, ring
// spacing, particle flow and fog. Scroll = scrubbed timeline.

const canvas = document.getElementById('scene') as HTMLCanvasElement;
const progressBar = document.getElementById('progress') as HTMLDivElement;

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050816);
scene.fog = new THREE.FogExp2(0x050816, 0.045);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);
camera.position.set(0, 0, 8);

// Lights
scene.add(new THREE.AmbientLight(0x334155, 1.2));
const key = new THREE.DirectionalLight(0x7dd3fc, 2);
key.position.set(4, 6, 4);
scene.add(key);

// Tunnel of rings — recycled pool, no per-frame allocation
const RING_COUNT = 40;
const rings: THREE.Mesh[] = [];
const ringGeo = new THREE.TorusGeometry(3.2, 0.05, 12, 64);
for (let i = 0; i < RING_COUNT; i++) {
  const hue = 0.52 + (i / RING_COUNT) * 0.12;
  const mat = new THREE.MeshStandardMaterial({
    color: new THREE.Color().setHSL(hue, 0.85, 0.6),
    emissive: new THREE.Color().setHSL(hue, 0.9, 0.35),
    emissiveIntensity: 0.8,
    roughness: 0.3,
    metalness: 0.7,
  });
  const ring = new THREE.Mesh(ringGeo, mat);
  ring.position.z = -i * 4;
  scene.add(ring);
  rings.push(ring);
}

// Particle starfield flowing toward the camera
const P_COUNT = 1200;
const pGeo = new THREE.BufferGeometry();
const pPos = new Float32Array(P_COUNT * 3);
for (let i = 0; i < P_COUNT; i++) {
  const r = 6 + Math.random() * 30;
  const a = Math.random() * Math.PI * 2;
  pPos[i * 3] = Math.cos(a) * r;
  pPos[i * 3 + 1] = Math.sin(a) * r;
  pPos[i * 3 + 2] = -Math.random() * 200;
}
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
const points = new THREE.Points(
  pGeo,
  new THREE.PointsMaterial({ color: 0x93c5fd, size: 0.12, transparent: true, opacity: 0.85 })
);
scene.add(points);

// Scroll → normalized progress
function getProgress(): number {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? window.scrollY / max : 0;
}

const clock = new THREE.Clock();
const tmpColor = new THREE.Color();

function tick() {
  requestAnimationFrame(tick);
  const t = clock.getElapsedTime();
  const p = getProgress(); // 0..1
  progressBar.style.width = `${p * 100}%`;

  // Camera dollies forward through the tunnel, easing in and out
  const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  camera.position.z = 8 - ease * 120;
  camera.position.y = Math.sin(t * 0.4) * 0.4;
  camera.lookAt(0, 0, camera.position.z - 10);

  // Rings drift toward camera; spacing breathes with scroll speed
  const spacing = 4 + Math.sin(p * Math.PI) * 2;
  for (let i = 0; i < rings.length; i++) {
    const ring = rings[i];
    ring.position.z += 0.35;
    if (ring.position.z > camera.position.z + 6) ring.position.z -= RING_COUNT * spacing;
    ring.rotation.z = t * 0.1 + i * 0.05;
    // fade rings far behind
    const d = Math.abs(ring.position.z - camera.position.z);
    (ring.material as THREE.MeshStandardMaterial).opacity =
      THREE.MathUtils.clamp(1.4 - d / 60, 0.05, 1);
    (ring.material as THREE.MeshStandardMaterial).transparent = true;
  }

  // Particles stream forward, wrap around
  const pos = pGeo.attributes.position as THREE.BufferAttribute;
  const arr = pos.array as Float32Array;
  for (let i = 0; i < P_COUNT; i++) {
    arr[i * 3 + 2] += 0.6 + p * 1.2;
    if (arr[i * 3 + 2] > camera.position.z + 10) arr[i * 3 + 2] -= 220;
  }
  pos.needsUpdate = true;

  // Fog thickens mid-journey
  (scene.fog as THREE.FogExp2).density = 0.03 + Math.sin(p * Math.PI) * 0.04;
  tmpColor.setHSL(0.6 - p * 0.1, 0.6, 0.5);
  (scene.background as THREE.Color).lerp(tmpColor, 0.02);

  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

tick();
