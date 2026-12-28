import * as THREE from "three";
import { createPyramidGeometry, createWavePlaneGeometry, createSpiralGeometry } from "./custom-geometries";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(8, 6, 10);
camera.lookAt(0, 0, 0);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.4));
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 10, 5);
scene.add(light);

// Custom pyramid
const pyramid = new THREE.Mesh(
  createPyramidGeometry(2),
  new THREE.MeshStandardMaterial({ color: 0xff6644, flatShading: true })
);
pyramid.position.set(-3, 1.5, 0);
scene.add(pyramid);

// Wave plane
const wave = new THREE.Mesh(
  createWavePlaneGeometry(8, 8, 32, 0.5, 2),
  new THREE.MeshStandardMaterial({ color: 0x4488ff, wireframe: true, side: THREE.DoubleSide })
);
wave.rotation.x = -Math.PI / 2;
wave.position.y = -0.5;
scene.add(wave);

// Spiral tube
const spiral = new THREE.Mesh(
  createSpiralGeometry(5, 2, 0.05),
  new THREE.MeshStandardMaterial({ color: 0x44ff88 })
);
spiral.position.set(3, 0, 0);
scene.add(spiral);

function animate() {
  requestAnimationFrame(animate);
  pyramid.rotation.y += 0.01;
  spiral.rotation.y += 0.02;
  renderer.render(scene, camera);
}
animate();
