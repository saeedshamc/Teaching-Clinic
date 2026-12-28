import * as THREE from "three";
import {
  moveTowards, lookAt2D, orbit, getForward, getRight, worldDelta, setFromSpherical,
} from "./transforms";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 5, 12);
camera.lookAt(0, 0, 0);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.5));
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 10, 5);
scene.add(light);

// Orbiting spheres
const spheres: THREE.Mesh[] = [];
for (let i = 0; i < 8; i++) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.3, 16, 16),
    new THREE.MeshStandardMaterial({
      color: new THREE.Color().setHSL(i / 8, 0.8, 0.5),
    })
  );
  spheres.push(mesh);
  scene.add(mesh);
}

// Arrow helper for direction
const arrow = new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), new THREE.Vector3(), 2, 0xffff00);
scene.add(arrow);

function animate() {
  requestAnimationFrame(animate);
  const t = performance.now() / 1000;

  spheres.forEach((s, i) => {
    const angle = t * 0.5 + (i / spheres.length) * Math.PI * 2;
    const radius = 3 + i * 0.5;
    orbit(s, new THREE.Vector3(0, 0, 0), radius, angle, 1);
    s.rotation.y = t + i;
  });

  // Arrow follows first sphere's forward
  const forward = getForward(spheres[0]);
  arrow.setDirection(forward);
  arrow.position.copy(spheres[0].position);

  renderer.render(scene, camera);
}
animate();
