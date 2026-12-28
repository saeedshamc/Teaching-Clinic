import * as THREE from "three";
import { createMaterials, MATERIAL_INFO } from "./materials";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 3, 12);
camera.lookAt(0, 1, 0);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.4));
const key = new THREE.DirectionalLight(0xffffff, 1.2);
key.position.set(5, 8, 5);
scene.add(key);
const rim = new THREE.DirectionalLight(0x4488ff, 0.5);
rim.position.set(-5, 3, -5);
scene.add(rim);

const mats = createMaterials();
const matNames = Object.keys(mats);
const spacing = 3;

matNames.forEach((name, i) => {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.8, 32, 32),
    mats[name as keyof typeof mats]
  );
  const row = Math.floor(i / 4);
  const col = i % 4;
  mesh.position.set((col - 1.5) * spacing, 2 - row * spacing, 0);
  scene.add(mesh);
});

function animate() {
  requestAnimationFrame(animate);
  scene.children.forEach(c => {
    if (c instanceof THREE.Mesh) c.rotation.y += 0.01;
  });
  renderer.render(scene, camera);
}
animate();
