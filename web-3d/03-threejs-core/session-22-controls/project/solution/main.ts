import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { createOrbitControls, createAutoRotateControls, transitionToPosition } from "./controls";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(8, 5, 10);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.4));
const key = new THREE.DirectionalLight(0xffffff, 1.2);
key.position.set(5, 10, 5);
key.castShadow = true;
scene.add(key);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(30, 30),
  new THREE.MeshStandardMaterial({ color: 0x334455 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// Display objects
const display = new THREE.Group();
for (let i = 0; i < 5; i++) {
  const mesh = new THREE.Mesh(
    i === 0 ? new THREE.BoxGeometry(1, 1, 1) : new THREE.SphereGeometry(0.5, 16, 16),
    new THREE.MeshStandardMaterial({
      color: new THREE.Color().setHSL(i / 5, 0.8, 0.5),
    })
  );
  mesh.position.set((i - 2) * 2.5, 0.5, 0);
  mesh.castShadow = true;
  display.add(mesh);
}
scene.add(display);

const controls = createOrbitControls(camera, renderer.domElement);

// Camera preset buttons
const presets = {
  front: { pos: [0, 2, 10], look: [0, 0.5, 0] },
  top: { pos: [0, 15, 0.1], look: [0, 0, 0] },
  side: { pos: [10, 2, 0], look: [0, 0.5, 0] },
  iso: { pos: [8, 8, 8], look: [0, 0.5, 0] },
};

window.addEventListener("keydown", e => {
  const p = presets[e.key as keyof typeof presets];
  if (p) {
    transitionToPosition(
      camera, controls,
      new THREE.Vector3(...p.pos as [number,number,number]),
      new THREE.Vector3(...p.look as [number,number,number]),
      800
    );
  }
});

function animate() {
  requestAnimationFrame(animate);
  controls.update(); // required for damping
  display.rotation.y += 0.005;
  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
