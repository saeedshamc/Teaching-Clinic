import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ---- Physics sandbox ------------------------------------------------------
// "Fake physics" (session 105): Verlet integration for the rope, impulse-free
// sphere collision resolution. Cheap, stable, dependency-free.

// ---------- Verlet rope ----------
interface P2 { x: number; y: number; px: number; py: number; pinned?: boolean }

const ROPE_LEN = 22;
const SEG = 0.28;
const GRAVITY = 0.0016;
const DAMPING = 0.985;
const ITERATIONS = 6;

const rope: P2[] = [];
for (let i = 0; i < ROPE_LEN; i++) {
  rope.push({ x: 0, y: 4 - i * SEG, px: 0, py: 4 - i * SEG, pinned: i === 0 });
}

function stepRope(anchorX: number, anchorY: number) {
  rope[0].x = anchorX; rope[0].y = anchorY;
  rope[0].px = anchorX; rope[0].py = anchorY;

  // integrate
  for (let i = 1; i < ROPE_LEN; i++) {
    const p = rope[i];
    const nx = p.x + (p.x - p.px) * DAMPING;
    const ny = p.y + (p.y - p.py) * DAMPING - GRAVITY;
    p.px = p.x; p.py = p.y;
    p.x = nx; p.y = ny;
  }

  // distance constraints (relaxation)
  for (let k = 0; k < ITERATIONS; k++) {
    for (let i = 0; i < ROPE_LEN - 1; i++) {
      const a = rope[i], b = rope[i + 1];
      let dx = b.x - a.x, dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 1e-6;
      const diff = (d - SEG) / d;
      const ox = dx * diff * 0.5, oy = dy * diff * 0.5;
      if (!a.pinned) { a.x += ox; a.y += oy; }
      b.x -= ox; b.y -= oy;
    }
    // floor collision y >= 0.35
    for (let i = 1; i < ROPE_LEN; i++) {
      if (rope[i].y < 0.35) rope[i].y = 0.35;
    }
  }
}

// ---------- Balls (simple ballistic + pairwise collision) ----------
interface Ball { mesh: THREE.Mesh; x: number; y: number; z: number; vx: number; vy: number; vz: number; r: number }

const balls: Ball[] = [];
const ballGeo = new THREE.SphereGeometry(1, 20, 16);
const ballMats = [0xf87171, 0x38bdf8, 0x34d399, 0xfbbf24, 0xa78bfa, 0xf472b6]
  .map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.35, metalness: 0.1 }));

const FLOOR_Y = 0.35;
const BOUNDS = 4.5;

function addBall(x = (Math.random() - 0.5) * 4, y = 3 + Math.random() * 3, z = (Math.random() - 0.5) * 2) {
  const mesh = new THREE.Mesh(ballGeo, ballMats[balls.length % ballMats.length]);
  mesh.castShadow = true;
  scene.add(mesh);
  const ball: Ball = {
    mesh, x, y, z,
    vx: (Math.random() - 0.5) * 0.06,
    vy: -0.02 - Math.random() * 0.03,
    vz: (Math.random() - 0.5) * 0.06,
    r: 0.28 + Math.random() * 0.15,
  };
  mesh.scale.setScalar(ball.r);
  balls.push(ball);
}

function stepBalls(dt: number) {
  const g = 0.0022 * dt * 60;
  for (const b of balls) {
    b.vy -= g;
    b.vx *= 0.999; b.vz *= 0.999;
    b.x += b.vx * dt * 60; b.y += b.vy * dt * 60; b.z += b.vz * dt * 60;

    // floor + walls
    if (b.y - b.r < FLOOR_Y) { b.y = FLOOR_Y + b.r; b.vy = -b.vy * 0.55; b.vx *= 0.92; b.vz *= 0.92; }
    if (b.x - b.r < -BOUNDS) { b.x = -BOUNDS + b.r; b.vx = -b.vx * 0.7; }
    if (b.x + b.r > BOUNDS) { b.x = BOUNDS - b.r; b.vx = -b.vx * 0.7; }
    if (b.z - b.r < -BOUNDS) { b.z = -BOUNDS + b.r; b.vz = -b.vz * 0.7; }
    if (b.z + b.r > BOUNDS) { b.z = BOUNDS - b.r; b.vz = -b.vz * 0.7; }
  }
  // pairwise sphere collision — positional correction + velocity swap
  for (let i = 0; i < balls.length; i++) {
    for (let j = i + 1; j < balls.length; j++) {
      const a = balls[i], b = balls[j];
      const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
      const d = Math.hypot(dx, dy, dz);
      const min = a.r + b.r;
      if (d < min && d > 1e-6) {
        const nx = dx / d, ny = dy / d, nz = dz / d;
        const overlap = (min - d) / 2;
        a.x -= nx * overlap; a.y -= ny * overlap; a.z -= nz * overlap;
        b.x += nx * overlap; b.y += ny * overlap; b.z += nz * overlap;
        // elastic-ish response along normal
        const rvx = b.vx - a.vx, rvy = b.vy - a.vy, rvz = b.vz - a.vz;
        const velAlong = rvx * nx + rvy * ny + rvz * nz;
        if (velAlong < 0) {
          const jimp = -velAlong * 0.9;
          a.vx -= jimp * nx; a.vy -= jimp * ny; a.vz -= jimp * nz;
          b.vx += jimp * nx; b.vy += jimp * ny; b.vz += jimp * nz;
        }
      }
    }
  }
  for (const b of balls) b.mesh.position.set(b.x, b.y, b.z);
}

// ---------- Rope ↔ balls interaction (rope pushes balls it touches) ----------
function ropeHitsBalls() {
  for (const b of balls) {
    for (const p of rope) {
      const dx = b.x - p.x, dy = b.y - p.y; // rope lives on the z=0 plane
      const d = Math.hypot(dx, dy, b.z);
      if (d < b.r + 0.06 && d > 1e-6) {
        const nx = dx / d, ny = dy / d;
        b.x += nx * 0.05; b.y += ny * 0.05;
        b.vx += nx * 0.02; b.vy += ny * 0.02;
      }
    }
  }
}

// ---------- Scene ----------
const canvas = document.getElementById('scene') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b1026);

const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
camera.position.set(0, 3.5, 9);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1.6, 0);
controls.maxPolarAngle = Math.PI / 2.1;

scene.add(new THREE.AmbientLight(0x64748b, 0.9));
const key = new THREE.DirectionalLight(0xffffff, 2);
key.position.set(5, 8, 5);
key.castShadow = true;
scene.add(key);
scene.add(new THREE.PointLight(0x818cf8, 25, 25).translateX(-5).translateY(3).translateZ(-4));

// Floor
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(30, 30),
  new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.9 })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = FLOOR_Y - 0.36;
floor.receiveShadow = true;
scene.add(floor);
const grid = new THREE.GridHelper(20, 20, 0x1e293b, 0x0f172a);
grid.position.y = FLOOR_Y - 0.35;
scene.add(grid);

// Ceiling anchor point marker
const anchor = new THREE.Mesh(
  new THREE.SphereGeometry(0.09, 12, 12),
  new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 0.7 })
);
scene.add(anchor);

// Rope line
const ropeGeo = new THREE.BufferGeometry();
ropeGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(ROPE_LEN * 3), 3));
const ropeLine = new THREE.Line(
  ropeGeo,
  new THREE.LineBasicMaterial({ color: 0x7dd3fc })
);
scene.add(ropeLine);
// rope as thin cylinders for visibility
const ropeCylGeo = new THREE.CylinderGeometry(0.015, 0.015, SEG, 5);
const ropeCylMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc });
const ropeCyls: THREE.Mesh[] = [];
for (let i = 0; i < ROPE_LEN - 1; i++) {
  const c = new THREE.Mesh(ropeCylGeo, ropeCylMat);
  scene.add(c);
  ropeCyls.push(c);
}

// Seed a few balls
for (let i = 0; i < 5; i++) addBall();

// Anchor drag: pointer down near anchor moves it in a plane
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let dragging = false;
const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
const dragPoint = new THREE.Vector3();
const anchorTarget = new THREE.Vector3(0, 4, 0);

canvas.addEventListener('pointerdown', (e) => {
  pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
  raycaster.setFromCamera(pointer, camera);
  const hit = raycaster.intersectObject(anchor);
  if (hit.length) dragging = true;
});
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
  raycaster.setFromCamera(pointer, camera);
  if (raycaster.ray.intersectPlane(dragPlane, dragPoint)) {
    anchorTarget.set(
      THREE.MathUtils.clamp(dragPoint.x, -BOUNDS, BOUNDS),
      THREE.MathUtils.clamp(dragPoint.y, 1.5, 6),
      0
    );
  }
});
window.addEventListener('pointerup', () => (dragging = false));

document.getElementById('add-ball')!.addEventListener('click', () => addBall());
document.getElementById('reset')!.addEventListener('click', () => {
  for (const b of balls) scene.remove(b.mesh);
  balls.length = 0;
  for (let i = 0; i < 5; i++) addBall();
});

const statsEl = document.getElementById('stats')!;
let frames = 0;

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}
window.addEventListener('resize', resize);
resize();

const clock = new THREE.Clock();
function tick() {
  requestAnimationFrame(tick);
  const dt = Math.min(clock.getDelta(), 0.05);
  const step = dt * 60;

  // smooth anchor follow (lerp back to rest position when not dragged)
  anchor.position.lerp(anchorTarget, dragging ? 0.35 : 0.02);

  stepRope(anchor.position.x, anchor.position.y);
  stepBalls(step);
  ropeHitsBalls();

  // update rope visuals
  const pos = ropeGeo.attributes.position as THREE.BufferAttribute;
  const arr = pos.array as Float32Array;
  for (let i = 0; i < ROPE_LEN; i++) {
    arr[i * 3] = rope[i].x; arr[i * 3 + 1] = rope[i].y; arr[i * 3 + 2] = 0;
  }
  pos.needsUpdate = true;
  for (let i = 0; i < ROPE_LEN - 1; i++) {
    const a = rope[i], b = rope[i + 1];
    const c = ropeCyls[i];
    const mid = new THREE.Vector3((a.x + b.x) / 2, (a.y + b.y) / 2, 0);
    c.position.copy(mid);
    c.scale.y = Math.hypot(b.x - a.x, b.y - a.y) / SEG;
    c.lookAt(b.x, b.y, 0.001);
    c.rotateX(Math.PI / 2);
  }

  controls.update();
  renderer.render(scene, camera);
  if (++frames % 30 === 0) statsEl.textContent = `balls: ${balls.length} · rope points: ${ROPE_LEN} · frames: ${frames}`;
}
tick();
