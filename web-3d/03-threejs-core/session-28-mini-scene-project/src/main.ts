/** Mini scene project — combines all core Three.js concepts. */
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

// ─── Scene Setup ───
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0e1a);
scene.fog = new THREE.Fog(0x0a0e1a, 15, 50);

const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(10, 8, 15);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
document.body.appendChild(renderer.domElement);

// ─── Lighting ───
scene.add(new THREE.AmbientLight(0xffffff, 0.2));

const key = new THREE.DirectionalLight(0xfff5e6, 1.5);
key.position.set(10, 15, 8);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.camera.left = -20;
key.shadow.camera.right = 20;
key.shadow.camera.top = 20;
key.shadow.camera.bottom = -20;
scene.add(key);

const rim = new THREE.DirectionalLight(0x4488ff, 0.5);
rim.position.set(-10, 5, -10);
scene.add(rim);

// ─── Ground ───
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(60, 60, 20, 20),
  new THREE.MeshStandardMaterial({ color: 0x1a2a3a, roughness: 0.9 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// ─── Grid ───
const grid = new THREE.GridHelper(40, 40, 0x334455, 0x1a2a3a);
(grid.material as THREE.Material).transparent = true;
(grid.material as THREE.Material).opacity = 0.3;
scene.add(grid);

// ─── Central Sculpture ───
const sculpture = new THREE.Group();
sculpture.name = "sculpture";

// Torus knot core
const core = new THREE.Mesh(
  new THREE.TorusKnotGeometry(1.5, 0.4, 200, 32, 2, 3),
  new THREE.MeshStandardMaterial({
    color: 0x4488ff,
    metalness: 0.9,
    roughness: 0.1,
    emissive: 0x112244,
    emissiveIntensity: 0.5,
  })
);
core.castShadow = true;
sculpture.add(core);

// Orbiting rings
const ringGroup = new THREE.Group();
ringGroup.name = "rings";
for (let i = 0; i < 3; i++) {
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(3 + i * 1.5, 0.05, 8, 64),
    new THREE.MeshStandardMaterial({
      color: new THREE.Color().setHSL(i / 3, 0.8, 0.6),
      metalness: 0.8,
      roughness: 0.2,
      emissive: new THREE.Color().setHSL(i / 3, 0.8, 0.3),
      emissiveIntensity: 0.3,
    })
  );
  ring.rotation.x = Math.PI / 2 + i * 0.3;
  ringGroup.add(ring);
}
sculpture.add(ringGroup);

// Pedestal
const pedestal = new THREE.Mesh(
  new THREE.CylinderGeometry(4, 5, 0.5, 32),
  new THREE.MeshStandardMaterial({ color: 0x334455, roughness: 0.5, metalness: 0.7 })
);
pedestal.position.y = -2.5;
pedestal.receiveShadow = true;
pedestal.castShadow = true;
scene.add(pedestal);

scene.add(sculpture);

// ─── Floating Particles ───
const particleCount = 200;
const particleGeo = new THREE.BufferGeometry();
const particlePos = new Float32Array(particleCount * 3);
const particleVel = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i++) {
  particlePos[i * 3] = (Math.random() - 0.5) * 30;
  particlePos[i * 3 + 1] = Math.random() * 15;
  particlePos[i * 3 + 2] = (Math.random() - 0.5) * 30;
  particleVel[i * 3] = (Math.random() - 0.5) * 0.02;
  particleVel[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
  particleVel[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
}
particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePos, 3));
const particles = new THREE.Points(
  particleGeo,
  new THREE.PointsMaterial({
    color: 0x4488ff,
    size: 0.1,
    transparent: true,
    opacity: 0.6,
    sizeAttenuation: true,
  })
);
scene.add(particles);

// ─── Controls ───
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 5;
controls.maxDistance = 40;
controls.maxPolarAngle = Math.PI / 2 - 0.1;
controls.target.set(0, 0, 0);

// ─── Animation ───
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();
  const t = clock.getElapsedTime();

  // Sculpture animation
  core.rotation.x += delta * 0.3;
  core.rotation.y += delta * 0.5;
  core.rotation.z += delta * 0.2;

  // Rings rotate independently
  ringGroup.children.forEach((ring, i) => {
    ring.rotation.z += delta * (0.2 + i * 0.1);
  });

  // Particles drift
  const pos = particleGeo.attributes.position;
  for (let i = 0; i < particleCount; i++) {
    pos.array[i * 3] += particleVel[i * 3];
    pos.array[i * 3 + 1] += particleVel[i * 3 + 1];
    pos.array[i * 3 + 2] += particleVel[i * 3 + 2];
    // Wrap around
    if (pos.array[i * 3] > 15) pos.array[i * 3] = -15;
    if (pos.array[i * 3] < -15) pos.array[i * 3] = 15;
    if (pos.array[i * 3 + 1] > 15) pos.array[i * 3 + 1] = 0;
    if (pos.array[i * 3 + 1] < 0) pos.array[i * 3 + 1] = 15;
    if (pos.array[i * 3 + 2] > 15) pos.array[i * 3 + 2] = -15;
    if (pos.array[i * 3 + 2] < -15) pos.array[i * 3 + 2] = 15;
  }
  pos.needsUpdate = true;

  // Camera subtle bob
  camera.position.y = 8 + Math.sin(t * 0.3) * 0.5;

  controls.update();
  renderer.render(scene, camera);
}
animate();

// ─── Resize ───
window.addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
