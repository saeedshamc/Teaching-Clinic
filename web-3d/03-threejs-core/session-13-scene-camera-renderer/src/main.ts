/**
 * Session 13 — First complete Three.js scene.
 * A spinning cube with proper lighting, shadows, and resize handling.
 */
import * as THREE from "three";
import { createCamera, createScene, createRenderer, addGround, addLighting } from "./scene-setup";

const config = {
  background: 0x0a0a1a,
  fog: { color: 0x0a0a1a, near: 20, far: 60 },
  cameraType: "perspective" as const,
  cameraPosition: [5, 4, 8] as [number, number, number],
  lookAt: [0, 1, 0] as [number, number, number],
  fov: 60,
};

const scene = createScene(config);
const camera = createCamera(config);
const renderer = createRenderer();
document.body.appendChild(renderer.domElement);

addGround(scene);
addLighting(scene);

// The hero cube
const cubeGeo = new THREE.BoxGeometry(2, 2, 2);
const cubeMat = new THREE.MeshStandardMaterial({
  color: 0x4488ff,
  roughness: 0.3,
  metalness: 0.7,
});
const cube = new THREE.Mesh(cubeGeo, cubeMat);
cube.position.y = 1.5;
cube.castShadow = true;
scene.add(cube);

// Orbit helper spheres
for (let i = 0; i < 5; i++) {
  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.3, 16, 16),
    new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(i / 5, 0.8, 0.5) })
  );
  const angle = (i / 5) * Math.PI * 2;
  sphere.position.set(Math.cos(angle) * 4, 0.3, Math.sin(angle) * 4);
  sphere.castShadow = true;
  scene.add(sphere);
}

// Animation loop
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();
  cube.rotation.x += delta * 0.5;
  cube.rotation.y += delta * 0.8;
  renderer.render(scene, camera);
}
animate();

// Resize handling
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
