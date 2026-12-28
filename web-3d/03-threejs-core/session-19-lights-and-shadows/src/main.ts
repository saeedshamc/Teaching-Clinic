import * as THREE from "three";
import { createDramaticRig, createStudioRig } from "./lighting";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(8, 5, 10);
camera.lookAt(0, 1, 0);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// Ground with shadow receiving
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(30, 30),
  new THREE.MeshStandardMaterial({ color: 0x334455, roughness: 0.9 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// Objects casting shadows
const objects: THREE.Mesh[] = [];
for (let i = 0; i < 5; i++) {
  const mesh = new THREE.Mesh(
    i % 2 === 0
      ? new THREE.BoxGeometry(1, 1, 1)
      : new THREE.SphereGeometry(0.6, 16, 16),
    new THREE.MeshStandardMaterial({
      color: new THREE.Color().setHSL(i / 5, 0.7, 0.5),
      roughness: 0.3 + (i % 3) * 0.2,
      metalness: i % 2,
    })
  );
  mesh.position.set((i - 2) * 3, 0.5, (i % 2) * 2 - 1);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  objects.push(mesh);
  scene.add(mesh);
}

// Toggle between rigs
let rig = createDramaticRig(scene);
window.addEventListener("keydown", e => {
  if (e.key === "1") {
    // Remove old lights
    scene.children.filter(c => c instanceof THREE.Light).forEach(l => scene.remove(l));
    rig = createStudioRig(scene);
  }
  if (e.key === "2") {
    scene.children.filter(c => c instanceof THREE.Light).forEach(l => scene.remove(l));
    rig = createDramaticRig(scene);
  }
});

function animate() {
  requestAnimationFrame(animate);
  const t = performance.now() / 1000;
  objects.forEach((obj, i) => {
    obj.rotation.y = t * (0.5 + i * 0.2);
    obj.position.y = 0.5 + Math.sin(t * 2 + i) * 0.1;
  });
  // Animate rim light
  rig.rim.position.x = Math.sin(t * 0.5) * 10;
  renderer.render(scene, camera);
}
animate();
