import * as THREE from "three";
import { GameClock, FixedUpdate } from "./animation-clock";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(5, 4, 8);
camera.lookAt(0, 0, 0);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const cube = new THREE.Mesh(
  new THREE.BoxGeometry(2, 2, 2),
  new THREE.MeshStandardMaterial({ color: 0x4488ff })
);
scene.add(new THREE.AmbientLight(0xffffff, 0.5));
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 10, 5);
scene.add(light);
scene.add(cube);

const clock = new GameClock();
const fixed = new FixedUpdate(1 / 60);
let physicsTime = 0;

function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();
  // render-rate independent animation
  cube.rotation.y += delta * 1.0;
  cube.rotation.x += delta * 0.5;

  // fixed-step physics
  const steps = fixed.update(performance.now());
  for (let i = 0; i < steps; i++) physicsTime += 1 / 60;

  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
