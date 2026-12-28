import * as THREE from "three";
import { createGradientEnvironment, applyEnvironment } from "../../03-threejs-core/session-30-environment-maps-hdri/src/env-maps";
import {
  createCarPaint, createChrome, createMirror, createGlass,
  createCeramic, createLacquer,
} from "./reflections";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 3, 14);
camera.lookAt(0, 0.5, 0);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// Environment
const envMap = createGradientEnvironment(renderer, 0x4488ff, 0x111122, 1.5);
applyEnvironment(scene, envMap, 1.2);

scene.add(new THREE.AmbientLight(0xffffff, 0.1));
const key = new THREE.DirectionalLight(0xffffff, 1.0);
key.position.set(5, 10, 5);
key.castShadow = true;
scene.add(key);

// Ground
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 40),
  new THREE.MeshStandardMaterial({ color: 0x1a2a3a, roughness: 0.8, metalness: 0.3 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// Reflection showcase
const materials = [
  { mat: createCarPaint(0xcc0000), name: "Car Paint" },
  { mat: createChrome(), name: "Chrome" },
  { mat: createMirror(), name: "Mirror" },
  { mat: createGlass(), name: "Glass" },
  { mat: createCeramic(0x3366cc), name: "Ceramic" },
  { mat: createLacquer(0x8b6914), name: "Lacquer" },
];

materials.forEach((item, i) => {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.9, 32, 32), item.mat);
  const angle = (i / materials.length) * Math.PI * 2;
  mesh.position.set(Math.cos(angle) * 5, 0.9, Math.sin(angle) * 5);
  mesh.castShadow = true;
  mesh.userData.name = item.name;
  scene.add(mesh);
});

// Labels
materials.forEach((item, i) => {
  const div = document.createElement("div");
  div.textContent = item.name;
  div.style.cssText = `position:fixed;bottom:20px;left:${20 + i * 15}%;color:#fff;font-size:12px;transform:translateX(-50%);`;
  document.body.appendChild(div);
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
