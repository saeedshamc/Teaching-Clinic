import * as THREE from 'three';

// ---- GPU particles --------------------------------------------------------
// 100k particles whose positions are computed in the VERTEX SHADER from
// per-particle seed attributes + uniforms. The CPU uploads the buffers once
// and never touches them again — the session-37/108 pattern.

const COUNT = 100_000;

// ---------- Seed attributes (uploaded once) ----------
const seeds = new Float32Array(COUNT * 4); // dirX, dirY, dirZ, speed
const sizes = new Float32Array(COUNT);
for (let i = 0; i < COUNT; i++) {
  // random point on sphere
  const u = Math.random() * 2 - 1;
  const th = Math.random() * Math.PI * 2;
  const s = Math.sqrt(1 - u * u);
  seeds[i * 4] = s * Math.cos(th);
  seeds[i * 4 + 1] = s * Math.sin(th);
  seeds[i * 4 + 2] = u;
  seeds[i * 4 + 3] = 0.3 + Math.random() * 0.9; // speed
  sizes[i] = Math.random();
}

// ---------- Shaders ----------
const vertexShader = /* glsl */ `
  attribute vec4 aSeed;   // direction + speed
  attribute float aSize; // 0..1 random
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec3 uMouse;
  uniform float uPointScale;
  varying float vFade;
  varying float vSeed;

  void main() {
    // spiral galaxy-ish flow: orbit around Y + vertical drift + radial pulse
    float t = uTime * aSeed.w * 0.15;
    float radius = 4.0 + aSize * 6.0 + sin(uTime * 0.3 + aSize * 20.0) * 1.2;
    float angle = t + aSize * 6.2831;

    vec3 pos = vec3(
      cos(angle) * radius,
      (aSize - 0.5) * 8.0 + sin(uTime * 0.2 + aSeed.x * 10.0) * 1.5,
      sin(angle) * radius
    );

    // mouse repels particles
    vec3 toMouse = pos - uMouse;
    float d = length(toMouse);
    pos += normalize(toMouse + 0.001) * smoothstep(3.0, 0.0, d) * 1.5;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    // size attenuates with distance; aSize gives variety
    float dist = -mv.z;
    gl_PointSize = uPointScale * uPixelRatio * (1.5 + aSize * 3.0) / dist;
    vFade = smoothstep(40.0, 10.0, dist);
    vSeed = aSize;
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  varying float vFade;
  varying float vSeed;
  uniform vec3 uColorA;
  uniform vec3 uColorB;

  void main() {
    // circular soft point
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.0, d) * vFade;
    vec3 col = mix(uColorA, uColorB, vSeed);
    gl_FragColor = vec4(col, alpha);
  }
`;

// ---------- Scene ----------
const canvas = document.getElementById('scene') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
camera.position.set(0, 0, 14);

const uniforms = {
  uTime: { value: 0 },
  uPixelRatio: { value: renderer.getPixelRatio() },
  uMouse: { value: new THREE.Vector3(0, 0, 0) },
  uPointScale: { value: 300 },
  uColorA: { value: new THREE.Color('#38bdf8') },
  uColorB: { value: new THREE.Color('#818cf8') },
};

const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(COUNT * 3), 3)); // unused but required
geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 100); // skip bounds check

const points = new THREE.Points(
  geo,
  new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
);
points.frustumCulled = false;
scene.add(points);

// ---------- UI ----------
const countEl = document.getElementById('count') as HTMLInputElement;
const speedEl = document.getElementById('speed') as HTMLInputElement;
const countVal = document.getElementById('count-val')!;
const readout = document.getElementById('readout')!;

let visible = COUNT;
let timeScale = 1;
countEl.addEventListener('input', () => {
  visible = Number(countEl.value);
  countVal.textContent = visible.toLocaleString();
  geo.setDrawRange(0, visible);
});
speedEl.addEventListener('input', () => { timeScale = Number(speedEl.value); });
geo.setDrawRange(0, visible);

// mouse → world-ish position (simple mapping)
window.addEventListener('pointermove', (e) => {
  uniforms.uMouse.value.set(
    ((e.clientX / window.innerWidth) * 2 - 1) * 8,
    -((e.clientY / window.innerHeight) * 2 - 1) * 5,
    0
  );
});

// ---------- Loop ----------
function resize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  uniforms.uPixelRatio.value = renderer.getPixelRatio();
}
window.addEventListener('resize', resize);
resize();

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clock = new THREE.Clock();
let frames = 0;
function tick() {
  requestAnimationFrame(tick);
  uniforms.uTime.value += clock.getDelta() * timeScale * (reduced ? 0 : 1);
  renderer.render(scene, camera);
  if (++frames % 60 === 0) {
    readout.textContent = `particles: ${visible.toLocaleString()} · draw calls: 1`;
  }
}
tick();
