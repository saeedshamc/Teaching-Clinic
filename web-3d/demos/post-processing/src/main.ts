import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

// ---- Post-processing pipeline -------------------------------------------
// EffectComposer chain: Render → Bloom → DoF → Vignette → Output.
// Sessions 32–34: bloom, depth of field, color grading.

const canvas = document.getElementById('scene') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050816);

const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
camera.position.set(0, 1.5, 8);

// ---------- Scene content: emissive objects to bloom ----------
scene.add(new THREE.AmbientLight(0x334155, 1.5));
const key = new THREE.DirectionalLight(0xffffff, 1.5);
key.position.set(4, 6, 4);
scene.add(key);

const objects: THREE.Mesh[] = [];
const palette = [0x38bdf8, 0xa78bfa, 0xf472b6, 0x34d399, 0xfbbf24];
for (let i = 0; i < 8; i++) {
  const geo = i % 2 === 0
    ? new THREE.IcosahedronGeometry(0.5 + Math.random() * 0.4, 0)
    : new THREE.TorusKnotGeometry(0.4, 0.12, 64, 8);
  const mat = new THREE.MeshStandardMaterial({
    color: palette[i % palette.length],
    emissive: palette[i % palette.length],
    emissiveIntensity: 0.9,
    roughness: 0.3,
    metalness: 0.2,
  });
  const m = new THREE.Mesh(geo, mat);
  m.position.set((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 4);
  scene.add(m);
  objects.push(m);
}

// ---------- Composer ----------
const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(scene, camera);
composer.addPass(renderPass);

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.9, // strength
  0.6, // radius
  0.15 // threshold — only bright/emissive pixels bloom
);
composer.addPass(bloomPass);

const bokehPass = new BokehPass(scene, camera, {
  focus: 8.0,
  aperture: 0.0002,
  maxblur: 0.01,
});
composer.addPass(bokehPass);
(bokehPass.uniforms['focus'] as any).value = 8.0;

const vignetteShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    offset: { value: 1.0 },
    darkness: { value: 1.1 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float offset;
    uniform float darkness;
    varying vec2 vUv;
    void main() {
      vec4 texel = texture2D(tDiffuse, vUv);
      vec2 uv = (vUv - vec2(0.5)) * vec2(offset);
      texel.rgb *= 1.0 - dot(uv, uv) * darkness;
      gl_FragColor = texel;
    }
  `,
};
const vignettePass = new ShaderPass(vignetteShader);
composer.addPass(vignettePass);
composer.addPass(new OutputPass());

// ---------- UI ----------
const bloomEl = document.getElementById('bloom') as HTMLInputElement;
const dofEl = document.getElementById('dof') as HTMLInputElement;
const vigEl = document.getElementById('vignette') as HTMLInputElement;
const expEl = document.getElementById('exposure') as HTMLInputElement;
const expVal = document.getElementById('exp-val')!;
const readout = document.getElementById('readout')!;

let bloomOn = true, dofOn = false, vigOn = true;

function syncPasses() {
  bloomPass.enabled = bloomOn;
  bokehPass.enabled = dofOn;
  vignettePass.enabled = vigOn;
  renderer.toneMappingExposure = Number(expEl.value);
  expVal.textContent = Number(expEl.value).toFixed(2);
  const count = [renderPass, bloomPass, bokehPass, vignettePass].filter(p => p.enabled).length + 1; // +output
  readout.textContent = `enabled passes: ${count} / 5`;
}

bloomEl.addEventListener('change', () => { bloomOn = bloomEl.checked; syncPasses(); });
dofEl.addEventListener('change', () => { dofOn = dofEl.checked; syncPasses(); });
vigEl.addEventListener('change', () => { vigOn = vigEl.checked; syncPasses(); });
expEl.addEventListener('input', syncPasses);
syncPasses();

// ---------- Loop ----------
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  composer.setSize(w, h);
}
window.addEventListener('resize', resize);
resize();

const clock = new THREE.Clock();
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function tick() {
  requestAnimationFrame(tick);
  const t = clock.getElapsedTime() * (reduced ? 0 : 1);
  objects.forEach((m, i) => {
    m.rotation.x = t * (0.3 + i * 0.05);
    m.rotation.y = t * (0.2 + i * 0.07);
    m.position.y += Math.sin(t * 0.8 + i) * 0.002;
  });
  camera.position.x = Math.sin(t * 0.2) * 1.5;
  camera.lookAt(0, 0, 0);
  composer.render(); // ← renders through the pass chain, not renderer.render
}
tick();
