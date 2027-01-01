import * as THREE from 'three';

// ---- Audio-reactive shader ----------------------------------------------
// Web Audio API (oscillator drone → AnalyserNode) feeds FFT bands into
// shader uniforms. Session-100 pattern: audio → uniforms → visuals.

const canvas = document.getElementById('scene') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

// ---------- GLSL: flowing fbm distorted by audio bands ----------
const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uBass;
  uniform float uMid;
  uniform float uHigh;
  uniform vec2 uMouse;

  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p){
    vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),
               mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);
  }
  float fbm(vec2 p){
    float v=0.0,a=0.5;
    for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.0; a*=0.5; }
    return v;
  }

  void main(){
    vec2 uv = vUv * 2.0 - 1.0;
    float t = uTime * 0.2;

    // audio bends the domain: bass = big slow swell, mid = ripple, high = shimmer
    vec2 warp = vec2(
      fbm(uv*2.0 + t) * (0.5 + uBass*1.5),
      fbm(uv*2.0 - t + 7.0) * (0.5 + uMid)
    );
    vec2 p = uv * (1.5 + uBass*2.0) + warp;
    float f = fbm(p + vec2(uHigh * sin(uv.y*20.0 + uTime*3.0)));

    // radial pulse on bass hits
    float d = length(uv - uMouse*0.5);
    f += uBass * 0.4 * exp(-d*d*3.0);

    vec3 deep   = vec3(0.05, 0.02, 0.12);
    vec3 midCol = vec3(0.49, 0.23, 0.93);   // violet
    vec3 hotCol = vec3(0.22, 0.90, 0.98);   // cyan
    vec3 bassCol= vec3(0.95, 0.35, 0.55);   // pink on bass

    vec3 col = mix(deep, midCol, smoothstep(0.25, 0.65, f));
    col = mix(col, hotCol, smoothstep(0.6, 0.95, f + uHigh*0.15));
    col = mix(col, bassCol, uBass * 0.55 * smoothstep(0.3, 0.8, f));

    gl_FragColor = vec4(col, 1.0);
  }
`;

// ---------- Audio graph ----------
let audioCtx: AudioContext | null = null;
let analyser: AnalyserNode | null = null;
const freqData = new Uint8Array(1024);
const bands = { bass: 0, mid: 0, high: 0 };

function startAudio() {
  audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  analyser = audioCtx.createAnalyser();
  analyser.fftSize = 2048;
  analyser.smoothingTimeConstant = 0.82;

  // Procedural ambient drone: detuned saws + slow LFO on filter = evolving pad
  const master = audioCtx.createGain();
  master.gain.value = 0.5;
  master.connect(analyser);
  analyser.connect(audioCtx.destination);

  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 900;
  filter.Q.value = 2;
  filter.connect(master);

  const lfo = audioCtx.createOscillator();
  lfo.frequency.value = 0.07;
  const lfoGain = audioCtx.createGain();
  lfoGain.gain.value = 500;
  lfo.connect(lfoGain).connect(filter.frequency);
  lfo.start();

  // bass drone (55Hz + octave), mid pad, high shimmer
  const voices: [number, OscillatorType, number][] = [
    [55, 'sawtooth', 0.35],
    [110, 'sawtooth', 0.25],
    [220, 'triangle', 0.18],
    [440, 'sine', 0.10],
    [880, 'sine', 0.05],
  ];
  for (const [freq, type, gain] of voices) {
    const osc = audioCtx.createOscillator();
    osc.type = type;
    osc.frequency.value = freq;
    const g = audioCtx.createGain();
    g.gain.value = gain;
    osc.connect(g).connect(filter);
    osc.start();
  }
}

function readBands() {
  if (!analyser) return;
  analyser.getByteFrequencyData(freqData);
  const avg = (from: number, to: number) => {
    let s = 0;
    for (let i = from; i < to; i++) s += freqData[i];
    return s / ((to - from) * 255);
  };
  // smooth toward targets to avoid jitter
  bands.bass += (avg(1, 12) - bands.bass) * 0.3;
  bands.mid  += (avg(12, 120) - bands.mid) * 0.3;
  bands.high += (avg(120, 400) - bands.high) * 0.3;
}

// ---------- Shader ----------
const uniforms = {
  uTime: { value: 0 },
  uBass: { value: 0 },
  uMid: { value: 0 },
  uHigh: { value: 0 },
  uMouse: { value: new THREE.Vector2(0, 0) },
};

const quad = new THREE.Mesh(
  new THREE.PlaneGeometry(2, 2),
  new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms, depthTest: false, depthWrite: false })
);
scene.add(quad);

window.addEventListener('pointermove', (e) => {
  uniforms.uMouse.value.set(
    (e.clientX / window.innerWidth) * 2 - 1,
    -((e.clientY / window.innerHeight) * 2 - 1)
  );
});

// ---------- UI ----------
const overlay = document.getElementById('overlay')!;
const startBtn = document.getElementById('start') as HTMLButtonElement;
const bassEl = document.getElementById('bass')!;
const midEl = document.getElementById('mid')!;
const highEl = document.getElementById('high')!;

startBtn.addEventListener('click', () => {
  startAudio();
  overlay.classList.add('hidden');
});

// ---------- Loop ----------
function resize() {
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', resize);
resize();

const clock = new THREE.Clock();
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function tick() {
  requestAnimationFrame(tick);
  readBands();
  uniforms.uTime.value += clock.getDelta() * (reduced ? 0 : 1);
  uniforms.uBass.value = bands.bass;
  uniforms.uMid.value = bands.mid;
  uniforms.uHigh.value = bands.high;
  bassEl.textContent = bands.bass.toFixed(2);
  midEl.textContent = bands.mid.toFixed(2);
  highEl.textContent = bands.high.toFixed(2);
  renderer.render(scene, camera);
}
tick();
