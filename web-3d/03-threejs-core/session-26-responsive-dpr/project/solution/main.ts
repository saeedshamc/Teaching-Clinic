import * as THREE from "three";
import { setupResponsive, getPixelRatio } from "./responsive";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(getPixelRatio(2));
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.5));
const key = new THREE.DirectionalLight(0xffffff, 1);
key.position.set(5, 10, 5);
scene.add(key);

const cube = new THREE.Mesh(
  new THREE.BoxGeometry(2, 2, 2),
  new THREE.MeshStandardMaterial({ color: 0x4488ff })
);
cube.position.y = 1;
scene.add(cube);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 20),
  new THREE.MeshStandardMaterial({ color: 0x334455 })
);
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

// Responsive setup
const cleanup = setupResponsive(camera, renderer, {
  maxPixelRatio: 2,
  onResize: (w, h) => {
    console.log(`Resized: ${w}×${h}, DPR=${window.devicePixelRatio}`);
  },
});

// Fullscreen on F key
window.addEventListener("keydown", e => {
  if (e.key === "f") {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }
});

function animate() {
  requestAnimationFrame(animate);
  cube.rotation.y += 0.01;
  renderer.render(scene, camera);
}
animate();

// Cleanup on unload
window.addEventListener("beforeunload", cleanup);
