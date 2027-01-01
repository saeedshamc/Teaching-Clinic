import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ---- 3D data visualization dashboard -------------------------------------
// Bar chart in 3D with dataset switching, animated transitions and KPIs.
// Mirrors capstone-148: createBarChart normalization + aggregate logic.

interface Dataset { label: string; values: number[]; color: number; unit: string }

const DATASETS: Record<string, Dataset> = {
  revenue: {
    label: 'Revenue ($k)',
    values: [42, 58, 51, 74, 69, 88, 95, 82, 104, 118, 99, 132],
    color: 0x38bdf8, unit: 'k$',
  },
  users: {
    label: 'Active users',
    values: [1200, 1450, 1380, 1620, 1780, 1650, 1920, 2100, 1980, 2350, 2210, 2600],
    color: 0xa78bfa, unit: '',
  },
  sessions: {
    label: 'Sessions',
    values: [800, 920, 870, 1100, 1240, 1180, 1350, 1480, 1420, 1660, 1580, 1900],
    color: 0x34d399, unit: '',
  },
};
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

// ---------- Chart math (pure, testable) ----------
function normalize(values: number[], maxHeight = 4): { heights: number[]; max: number } {
  const max = Math.max(...values);
  return { heights: values.map((v) => (v / max) * maxHeight), max };
}
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
const avg = (a: number[]) => sum(a) / a.length;

// ---------- Scene ----------
const canvas = document.getElementById('scene') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050816);

const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.set(8, 7, 10);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1.6, 0);
controls.maxPolarAngle = Math.PI / 2.15;

scene.add(new THREE.AmbientLight(0x475569, 1.4));
const key = new THREE.DirectionalLight(0xffffff, 2);
key.position.set(6, 10, 6);
key.castShadow = true;
scene.add(key);
const rim = new THREE.PointLight(0x818cf8, 30, 30);
rim.position.set(-6, 4, -4);
scene.add(rim);

// Floor grid
const grid = new THREE.GridHelper(14, 14, 0x1e293b, 0x0f172a);
scene.add(grid);

// Bars pool — one mesh per data point, heights animated
const GROUP = new THREE.Group();
scene.add(GROUP);
const barGeo = new THREE.BoxGeometry(0.55, 1, 0.55);
barGeo.translate(0, 0.5, 0); // pivot at bottom
const bars: THREE.Mesh[] = [];
const barMat = new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.4 });

let current: Dataset = DATASETS.revenue;
let targetHeights: number[] = [];

function buildBars(values: number[]) {
  // remove old
  for (const b of bars) {
    GROUP.remove(b);
    (b.material as THREE.Material).dispose();
  }
  bars.length = 0;
  const { heights } = normalize(values);
  targetHeights = heights;
  const n = values.length;
  values.forEach((_, i) => {
    const mat = barMat.clone();
    mat.color.set(current.color);
    const mesh = new THREE.Mesh(barGeo, mat);
    mesh.position.set((i - (n - 1) / 2) * 0.85, 0, 0);
    mesh.scale.y = 0.001;
    mesh.castShadow = true;
    GROUP.add(mesh);
    bars.push(mesh);
  });
}

// Value labels as sprites would cost assets — use HTML-free approach:
// a simple extruded "peak marker"
const peak = new THREE.Mesh(
  new THREE.OctahedronGeometry(0.28),
  new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 0.8 })
);
scene.add(peak);

// ---------- UI ----------
const totalEl = document.getElementById('total')!;
const peakEl = document.getElementById('peak')!;
const avgEl = document.getElementById('avg')!;

function updateKpis(ds: Dataset) {
  totalEl.textContent = `${sum(ds.values).toLocaleString()} ${ds.unit}`.trim();
  peakEl.textContent = `${Math.max(...ds.values).toLocaleString()} (${MONTHS[ds.values.indexOf(Math.max(...ds.values))]})`;
  avgEl.textContent = avg(ds.values).toFixed(1);
}

document.querySelectorAll<HTMLButtonElement>('.tabs button').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tabs button').forEach((b) => b.setAttribute('aria-selected', 'false'));
    btn.setAttribute('aria-selected', 'true');
    current = DATASETS[btn.dataset.ds!];
    bars.forEach((b) => (b.material as THREE.MeshStandardMaterial).color.set(current.color));
    buildBars(current.values);
    updateKpis(current);
  });
});

// ---------- Loop: ease bars toward targets ----------
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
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
  // smooth height transitions (exponential ease)
  bars.forEach((b, i) => {
    const target = targetHeights[i] ?? 0;
    b.scale.y += (target - b.scale.y) * Math.min(1, dt * 6);
  });
  // peak marker hovers over tallest bar
  const maxIdx = targetHeights.indexOf(Math.max(...targetHeights));
  const maxH = targetHeights[maxIdx] ?? 0;
  peak.position.set(bars[maxIdx]?.position.x ?? 0, maxH + 0.5 + Math.sin(clock.elapsedTime * 2) * 0.15, 0);
  peak.rotation.y += dt;
  controls.update();
  renderer.render(scene, camera);
}

buildBars(current.values);
updateKpis(current);
tick();
