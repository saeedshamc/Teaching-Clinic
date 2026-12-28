import * as THREE from "three";
import { createGradientEnvironment, createRoomEnvironment, applyEnvironment } from "./env-maps";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 3, 12);
camera.lookAt(0, 0, 0);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

// Environment map
const envMap = createGradientEnvironment(renderer, 0x4488ff, 0x111122, 1.0);
applyEnvironment(scene, envMap, 1.0);

// Minimal lighting — env map does the work
scene.add(new THREE.AmbientLight(0xffffff, 0.1));

// PBR spheres showing reflections
const materials = [
  new THREE.MeshPhysicalMaterial({ color: 0xff0000, metalness: 1.0, roughness: 0.1 }),
  new THREE.MeshPhysicalMaterial({ color: 0x00ff00, metalness: 1.0, roughness: 0.3 }),
  new THREE.MeshPhysicalMaterial({ color: 0x0000ff, metalness: 0.0, roughness: 0.05, clearcoat: 1 }),
  new THREE.MeshPhysicalMaterial({ color: 0xffff00, metalness: 0.5, roughness: 0.5 }),
  new THREE.MeshPhysicalMaterial({ color: 0xff00ff, metalness: 1.0, roughness: 0.8 }),
  new THREE.MeshPhysicalMaterial({ color: 0x00ffff, metalness: 0.0, roughness: 0.2, transmission: 0.5 }),
];

materials.forEach((mat, i) => {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 32), mat);
  const angle = (i / materials.length) * Math.PI * 2;
  mesh.position.set(Math.cos(angle) * 4, 0, Math.sin(angle) * 4);
  scene.add(mesh);
});

// Ground
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(30, 30),
  new THREE.MeshStandardMaterial({ color: 0x1a2a3a, roughness: 0.9, metalness: 0.1 })
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -2;
scene.add(ground);

// Env intensity slider
const intensityEl = document.createElement("input");
intensityEl.type = "range";
intensityEl.min = "0";
intensityEl.max = "2";
intensityEl.step = "0.01";
intensityEl.value = "1";
intensityEl.style.cssText = "position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:100;";
document.body.appendChild(intensityEl);
intensityEl.addEventListener("input", () => {
  scene.environmentIntensity = parseFloat(intensityEl.value);
});

function animate() {
  requestAnimationFrame(animate);
  scene.children.forEach(c => {
    if (c instanceof THREE.Mesh && c.geometry instanceof THREE.SphereGeometry) {
      c.rotation.y += 0.005;
    }
  });
  renderer.render(scene, camera);
}
animate();
