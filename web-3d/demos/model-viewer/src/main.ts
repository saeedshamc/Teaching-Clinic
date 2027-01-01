import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// ---- glTF pipeline demo ---------------------------------------------------
// Build a procedural model → export GLB → re-import via GLTFLoader.
// Covers sessions 41 (gltf-structure), 42 (loading/inspecting), 57 (export/verify).

const log = (msg: string) => {
  const el = document.getElementById('log')!;
  el.textContent += `\n${msg}`;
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
camera.position.set(3.5, 2.2, 4.5);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1, 0);

scene.add(new THREE.AmbientLight(0x64748b, 0.8));
const key = new THREE.DirectionalLight(0xffffff, 2);
key.position.set(4, 6, 4);
key.castShadow = true;
scene.add(key);
scene.add(new THREE.PointLight(0x38bdf8, 20, 20).translateX(-4).translateY(2).translateZ(-3));

const floor = new THREE.Mesh(
  new THREE.CircleGeometry(8, 48),
  new THREE.ShadowMaterial({ opacity: 0.35 })
);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

const modelRoot = new THREE.Group();
scene.add(modelRoot);

// ---------- Procedural "robot" ----------
function buildRobot(): THREE.Group {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.4, metalness: 0.7 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3, metalness: 0.5, emissive: 0x0c4a6e, emissiveIntensity: 0.6 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.4 });

  const box = (w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0, name = '') => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.name = name;
    return m;
  };
  const cyl = (rt: number, rb: number, h: number, mat: THREE.Material, x = 0, y = 0, z = 0, name = '') => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 16), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.name = name;
    return m;
  };
  const sph = (r: number, mat: THREE.Material, x = 0, y = 0, z = 0, name = '') => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.name = name;
    return m;
  };

  // legs
  g.add(cyl(0.09, 0.11, 0.7, darkMat, -0.22, 0.35, 0, 'legL'));
  g.add(cyl(0.09, 0.11, 0.7, darkMat, 0.22, 0.35, 0, 'legR'));
  // torso
  g.add(box(0.7, 0.9, 0.4, bodyMat, 0, 1.15, 0, 'torso'));
  g.add(box(0.72, 0.12, 0.42, accentMat, 0, 0.78, 0, 'belt'));
  // arms
  g.add(box(0.14, 0.7, 0.14, bodyMat, -0.48, 1.15, 0, 'armL'));
  g.add(box(0.14, 0.7, 0.14, bodyMat, 0.48, 1.15, 0, 'armR'));
  g.add(sph(0.1, darkMat, -0.48, 0.72, 0, 'handL'));
  g.add(sph(0.1, darkMat, 0.48, 0.72, 0, 'handR'));
  // head
  g.add(box(0.5, 0.42, 0.42, bodyMat, 0, 1.95, 0, 'head'));
  g.add(box(0.34, 0.1, 0.05, accentMat, 0, 1.95, 0.22, 'visor'));
  g.add(cyl(0.02, 0.02, 0.35, darkMat, 0, 2.3, 0, 'antenna'));
  g.add(sph(0.06, accentMat, 0, 2.5, 0, 'antennaTip'));

  g.traverse((o) => { o.frustumCulled = true; });
  return g;
}

// ---------- Export ----------
const exporter = new GLTFExporter();
document.getElementById('export')!.addEventListener('click', () => {
  log('Exporting GLB…');
  const source = buildRobot();
  exporter.parse(
    source,
    (result) => {
      const blob = new Blob([result as ArrayBuffer], { type: 'model/gltf-binary' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'robot.glb';
      a.click();
      URL.revokeObjectURL(url);
      const sizeKB = (blob.size / 1024).toFixed(1);
      log(`Exported robot.glb — ${sizeKB} KB, binary glTF 2.0`);
      source.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
        }
      });
    },
    (err) => log(`Export failed: ${err}`),
    { binary: true }
  );
});

// ---------- Import ----------
const loader = new GLTFLoader();
const fileInput = document.getElementById('file') as HTMLInputElement;
document.getElementById('import')!.addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', () => {
  const file = fileInput.files?.[0];
  if (!file) return;
  log(`Loading ${file.name} (${(file.size / 1024).toFixed(1)} KB)…`);
  const reader = new FileReader();
  reader.onload = () => {
    loader.parse(
      reader.result as ArrayBuffer,
      '',
      (gltf) => {
        // clear previous
        while (modelRoot.children.length) modelRoot.remove(modelRoot.children[0]);
        modelRoot.add(gltf.scene);
        // inspect: count meshes/materials — session-42 pattern
        let meshes = 0, tris = 0;
        gltf.scene.traverse((o) => {
          if (o instanceof THREE.Mesh) {
            meshes++;
            const geo = o.geometry;
            tris += (geo.index ? geo.index.count : geo.attributes.position.count) / 3;
          }
        });
        log(`Loaded OK — ${meshes} meshes, ~${Math.round(tris)} triangles`);
        gltf.scene.traverse((o) => {
          if (o instanceof THREE.Mesh) { o.castShadow = true; o.receiveShadow = true; }
        });
      },
      (err) => log(`Import failed: ${err}`)
    );
  };
  reader.readAsArrayBuffer(file);
});

// Show the source robot initially so something is on screen
modelRoot.add(buildRobot());
log('Source robot loaded (procedural). Export it, then re-import the .glb.');

// ---------- Loop ----------
function resize() {
  const w = container.clientWidth, h = container.clientHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}
window.addEventListener('resize', resize);
resize();

const clock = new THREE.Clock();
function tick() {
  requestAnimationFrame(tick);
  modelRoot.rotation.y += 0.005;
  controls.update();
  renderer.render(scene, camera);
}
tick();
