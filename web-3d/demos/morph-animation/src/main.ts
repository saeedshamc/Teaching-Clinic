import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ---- Morph targets + skeletal (bone) animation ---------------------------
// Left: blob with 3 morph targets driven by weights (session 92).
// Right: robot arm rig — Object3D bone chain animated by AnimationMixer
// with keyframe tracks (session 91). No skinning needed to show the mixer.

const container = document.getElementById('scene') as HTMLElement;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b1026);

const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.set(0, 2.2, 7.5);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1.4, 0);

scene.add(new THREE.AmbientLight(0x64748b, 0.9));
const key = new THREE.DirectionalLight(0xffffff, 2);
key.position.set(4, 6, 4);
key.castShadow = true;
scene.add(key);
scene.add(new THREE.PointLight(0x38bdf8, 25, 25).translateX(-4).translateY(3).translateZ(-4));

const floor = new THREE.Mesh(
  new THREE.CircleGeometry(10, 48),
  new THREE.ShadowMaterial({ opacity: 0.35 })
);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

// ---------- 1) Morph-target blob ----------
const blobGeo = new THREE.IcosahedronGeometry(1, 5);
const blobBase = blobGeo.attributes.position.array.slice() as Float32Array;
const blobCount = blobGeo.attributes.position.count;

function makeMorph(fn: (x: number, y: number, z: number, i: number) => [number, number, number]) {
  const arr = new Float32Array(blobCount * 3);
  for (let i = 0; i < blobCount; i++) {
    const [x, y, z] = fn(blobBase[i * 3], blobBase[i * 3 + 1], blobBase[i * 3 + 2], i);
    arr[i * 3] = x; arr[i * 3 + 1] = y; arr[i * 3 + 2] = z;
  }
  return new THREE.Float32BufferAttribute(arr, 3);
}

// morph 0: spikes — push vertices out along normal-ish (radial)
blobGeo.morphAttributes.position = [
  makeMorph((x, y, z) => {
    const d = Math.hypot(x, y, z) || 1;
    const spike = Math.pow(Math.abs(Math.sin(Math.atan2(z, x) * 6)), 2) * 0.8;
    return [x * (1 + spike / d * d * 0), y * (1 + spike), z]; // stretch Y on ridges
  }),
  // morph 1: wave — sine displacement
  makeMorph((x, y, z, i) => {
    const w = Math.sin(x * 4 + y * 2) * 0.35;
    return [x + w * 0.3, y + w, z + w * 0.3];
  }),
];

const blobMat = new THREE.MeshStandardMaterial({
  color: 0x38bdf8, roughness: 0.25, metalness: 0.3,
  emissive: 0x0c4a6e, emissiveIntensity: 0.5,
});
const blob = new THREE.Mesh(blobGeo, blobMat);
blob.position.set(-2.2, 1.5, 0);
blob.castShadow = true;
scene.add(blob);

// ---------- 2) Bone rig: robot arm ----------
const rig = new THREE.Group();
rig.position.set(2.0, 0, 0);
scene.add(rig);

const boneMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.4, metalness: 0.7 });
const jointMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.3, metalness: 0.8 });

function limb(radius: number, len: number, mat: THREE.Material) {
  const geo = new THREE.CapsuleGeometry(radius, len, 6, 14);
  geo.translate(0, len / 2 + radius, 0); // pivot at joint
  return new THREE.Mesh(geo, mat);
}
function joint(r: number) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), jointMat);
  return m;
}

const shoulder = new THREE.Group(); shoulder.position.y = 3.4; rig.add(shoulder);
const upperArm = limb(0.14, 1.1, boneMat); shoulder.add(upperArm);
const elbow = new THREE.Group(); elbow.position.y = 1.35; upperArm.add(elbow);
const forearm = limb(0.11, 1.0, boneMat); elbow.add(forearm);
const wrist = new THREE.Group(); wrist.position.y = 1.25; forearm.add(wrist);
const hand = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.25, 0.4), boneMat);
hand.position.y = 0.15; wrist.add(hand);

[shoulder, elbow, wrist].forEach((j, i) => {
  const s = joint(i === 0 ? 0.16 : 0.12);
  j.add(s);
});
// base post
const post = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 3.2, 16), boneMat);
post.position.y = 1.6; rig.add(post);

// ---------- AnimationMixer with keyframe tracks ----------
const mixer = new THREE.AnimationMixer(rig);

// shoulder: slow wave rotation.z over 4s loop
const shoulderTrack = new THREE.VectorKeyframeTrack(
  'shoulder.rotation[z]',
  [0, 1, 2, 3, 4],
  [0.6, -0.4, 0.6, -0.4, 0.6]
);
// elbow: bend oscillation (different phase)
const elbowTrack = new THREE.VectorKeyframeTrack(
  'elbow.rotation[z]',
  [0, 0.8, 1.6, 2.4, 3.2, 4],
  [-0.3, -1.2, -0.3, -1.2, -0.3, -1.2]
);
// wrist: twist
const wristTrack = new THREE.VectorKeyframeTrack(
  'wrist.rotation[y]',
  [0, 2, 4],
  [0, Math.PI, Math.PI * 2]
);
// whole rig: gentle bob on Y
const rigTrack = new THREE.VectorKeyframeTrack(
  'position[y]',
  [0, 2, 4],
  [0, 0.15, 0]
);

const clip = new THREE.AnimationClip('arm-wave', 4, [shoulderTrack, elbowTrack, wristTrack, rigTrack]);
const action = mixer.clipAction(clip);
action.play();
let playing = true;

// ---------- Morph UI ----------
const MORPHS = ['sphere', 'spike', 'wave'] as const;
let morphState: Record<string, number> = { sphere: 1, spike: 0, wave: 0 };

const morphBtns = document.querySelectorAll<HTMLButtonElement>('[id^="morph-"]');
morphBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    morphBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    const target = btn.id.replace('morph-', '');
    // ease weights toward target: reset all, set chosen to 1
    for (const k of MORPHS) morphState[k] = k === target ? 1 : 0;
  });
});

document.getElementById('rig-play')!.addEventListener('click', (e) => {
  playing = true;
  action.play();
  (e.target as HTMLElement).setAttribute('aria-pressed', 'true');
  document.getElementById('rig-stop')!.setAttribute('aria-pressed', 'false');
});
document.getElementById('rig-stop')!.addEventListener('click', (e) => {
  playing = false;
  action.stop();
  (e.target as HTMLElement).setAttribute('aria-pressed', 'true');
  document.getElementById('rig-play')!.setAttribute('aria-pressed', 'false');
});

const statsEl = document.getElementById('stats')!;
let frames = 0;

// ---------- Loop ----------
function resize() {
  const w = container.clientWidth, h = container.clientHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}
window.addEventListener('resize', resize);
resize();

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clock = new THREE.Clock();
function tick() {
  requestAnimationFrame(tick);
  const dt = Math.min(clock.getDelta(), 0.05);

  // ease morph weights toward targets (smooth transitions)
  const cur = blob.morphTargetInfluences!;
  const targets = [morphState.sphere * 0, morphState.spike, morphState.wave];
  // influence[0]=spikes, influence[1]=wave (sphere is base = all zeros)
  for (let i = 0; i < 2; i++) {
    cur[i] += (targets[i + 1] - cur[i]) * Math.min(1, dt * 4);
  }
  // idle breathing when "sphere" selected
  if (morphState.sphere === 1) blob.scale.setScalar(1 + Math.sin(clock.elapsedTime * 1.5) * 0.05);
  else blob.scale.setScalar(1);

  if (playing && !reduced) mixer.update(dt);
  controls.update();
  renderer.render(scene, camera);
  if (++frames % 60 === 0) {
    statsEl.textContent = `mixer: ${playing ? 'playing' : 'stopped'} · morphs: spike=${cur[0].toFixed(2)} wave=${cur[1].toFixed(2)}`;
  }
}
tick();
