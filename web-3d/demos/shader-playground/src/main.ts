import * as THREE from 'three';

// ---- Shader playground ---------------------------------------------------
// Fullscreen fragment shader (fbm noise + palette gradients + mouse
// interaction) driven entirely by uniforms — the ShaderMaterial pattern
// from sessions 63–70 of the course.

const canvas = document.getElementById('scene') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

// ---------- GLSL ----------
const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScale;
  uniform vec3 uColA;
  uniform vec3 uColB;
  uniform vec3 uColC;

  // Hash + value noise + fbm — classic shader toolbox
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1, 0)), u.x),
      mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x),
      u.y
    );
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p *= 2.0;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv * 2.0 - 1.0;
    uv.x *= uScale / 3.0;

    // domain-warped fbm — organic flowing pattern
    vec2 q = vec2(fbm(uv * 1.5 + uTime * 0.15),
                  fbm(uv * 1.5 - uTime * 0.12));
    vec2 r = vec2(fbm(uv * 2.0 + q * 1.8 + vec2(1.7, 9.2) + uTime * 0.1),
                  fbm(uv * 2.0 + q * 1.8 + vec2(8.3, 2.8) - uTime * 0.08));
    float f = fbm(uv * 1.8 + r * 1.5);

    // mouse pushes the pattern away (interactive ripple)
    float d = length(uv - uMouse);
    f += 0.15 * exp(-d * d * 4.0) * sin(uTime * 4.0);

    // palette gradient: A → B → C bands
    vec3 col = mix(uColA, uColB, smoothstep(0.2, 0.6, f));
    col = mix(col, uColC, smoothstep(0.55, 0.95, f));
    col += vec3(0.04) * f; // subtle lift in bright regions

    gl_FragColor = vec4(col, 1.0);
  }
`;

// ---------- Uniforms (single source of truth) ----------
const PALETTES: [THREE.Color, THREE.Color, THREE.Color][] = [
  [new THREE.Color('#38bdf8'), new THREE.Color('#818cf8'), new THREE.Color('#e0f2fe')], // Aurora
  [new THREE.Color('#f472b6'), new THREE.Color('#fbbf24'), new THREE.Color('#7c2d12')], // Sunset
  [new THREE.Color('#34d399'), new THREE.Color('#22d3ee'), new THREE.Color('#ecfeff')], // Lagoon
  [new THREE.Color('#f87171'), new THREE.Color('#a78bfa'), new THREE.Color('#fef3c7')], // Ember
];

const uniforms = {
  uTime: { value: 0 },
  uMouse: { value: new THREE.Vector2(0, 0) },
  uScale: { value: 3 },
  uColA: { value: PALETTES[0][0] },
  uColB: { value: PALETTES[0][1] },
  uColC: { value: PALETTES[0][2] },
};

const material = new THREE.ShaderMaterial({
  vertexShader,
  fragmentShader,
  uniforms,
  depthTest: false,
  depthWrite: false,
});

const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
scene.add(quad);

// ---------- UI wiring ----------
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let speed = 1;

const speedEl = document.getElementById('speed') as HTMLInputElement;
const scaleEl = document.getElementById('scale') as HTMLInputElement;
const speedVal = document.getElementById('speed-val')!;
const scaleVal = document.getElementById('scale-val')!;
const readout = document.getElementById('readout')!;

speedEl.addEventListener('input', () => {
  speed = Number(speedEl.value);
  speedVal.textContent = speed.toFixed(1);
});
scaleEl.addEventListener('input', () => {
  uniforms.uScale.value = Number(scaleEl.value);
  scaleVal.textContent = scaleEl.value;
});

document.querySelectorAll<HTMLButtonElement>('.pal').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pal').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    const [a, b, c] = PALETTES[Number(btn.dataset.pal)];
    uniforms.uColA.value.copy(a);
    uniforms.uColB.value.copy(b);
    uniforms.uColC.value.copy(c);
  });
});

// mouse → uv space (-1..1)
window.addEventListener('pointermove', (e) => {
  uniforms.uMouse.value.set(
    (e.clientX / window.innerWidth) * 2 - 1,
    -((e.clientY / window.innerHeight) * 2 - 1)
  );
});

// ---------- Loop ----------
function resize() {
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', resize);
resize();

const clock = new THREE.Clock();
let frames = 0;
function tick() {
  requestAnimationFrame(tick);
  uniforms.uTime.value += clock.getDelta() * speed * (reducedMotion ? 0 : 1);
  renderer.render(scene, camera);
  if (++frames % 30 === 0) readout.textContent = `frag calls: ${frames}`;
}
tick();
