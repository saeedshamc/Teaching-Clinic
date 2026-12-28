import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { setupHoverHighlight, setupClickSelect, createRayDebug } from "./raycast";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 5, 12);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.5));
const key = new THREE.DirectionalLight(0xffffff, 1);
key.position.set(5, 10, 5);
scene.add(key);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 20),
  new THREE.MeshStandardMaterial({ color: 0x334455 })
);
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

// Pickable objects
const pickables: THREE.Mesh[] = [];
const colors = [0xff4444, 0x44ff44, 0x4444ff, 0xffff44, 0xff44ff];
for (let i = 0; i < 5; i++) {
  const mesh = new THREE.Mesh(
    i === 0 ? new THREE.BoxGeometry(1.5, 1.5, 1.5) : new THREE.SphereGeometry(0.8, 16, 16),
    new THREE.MeshStandardMaterial({ color: colors[i], roughness: 0.5 })
  );
  mesh.position.set((i - 2) * 3, 0.8, (i % 2) * 2 - 1);
  mesh.userData.index = i;
  pickables.push(mesh);
  scene.add(mesh);
}

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0.5, 0);

// Hover highlight
setupHoverHighlight(camera, renderer.domElement, pickables, (obj) => {
  document.body.style.cursor = obj ? "pointer" : "default";
});

// Click select
let selected: THREE.Object3D | null = null;
setupClickSelect(camera, renderer.domElement, pickables, (obj) => {
  if (selected) {
    const mat = (selected as THREE.Mesh).material as THREE.MeshStandardMaterial;
    mat.emissive.setHex(0x000000);
  }
  selected = obj;
  if (selected) {
    const mat = (selected as THREE.Mesh).material as THREE.MeshStandardMaterial;
    mat.emissive.setHex(0x224466);
    console.log("Selected:", obj?.userData.index);
  }
});

// Ray debug on shift+click
renderer.domElement.addEventListener("click", (e) => {
  if (e.shiftKey) {
    const rect = renderer.domElement.getBoundingClientRect();
    const mouse = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    const { line } = createRayDebug(camera, mouse);
    scene.add(line);
    setTimeout(() => scene.remove(line), 2000);
  }
});

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  pickables.forEach((m, i) => {
    m.rotation.y += 0.01 * (i + 1);
  });
  renderer.render(scene, camera);
}
animate();
