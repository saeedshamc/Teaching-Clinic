import * as THREE from "three";
import {
  createCheckerTexture, createGradientTexture, createNoiseTexture,
  createUVTestTexture, configureTexture,
} from "./textures";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 4, 12);
camera.lookAt(0, 0, 0);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.6));
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 10, 5);
scene.add(light);

// Textured spheres with different UV patterns
const texChecker = createCheckerTexture(256, 8);
configureTexture(texChecker, 2, 2);

const texGradient = createGradientTexture(256);
const texNoise = createNoiseTexture(256);
configureTexture(texNoise, 4, 4);
const texUV = createUVTestTexture();

const textures = [texChecker, texGradient, texNoise, texUV];
const positions = [-4.5, -1.5, 1.5, 4.5];

textures.forEach((tex, i) => {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(1.2, 32, 32),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 })
  );
  mesh.position.set(positions[i], 0, 0);
  scene.add(mesh);
});

// Ground with checker
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 20),
  new THREE.MeshStandardMaterial({ map: createCheckerTexture(512, 16), roughness: 0.9 })
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -2;
scene.add(ground);

function animate() {
  requestAnimationFrame(animate);
  scene.children.forEach(c => {
    if (c instanceof THREE.Mesh && c.geometry instanceof THREE.SphereGeometry) {
      c.rotation.y += 0.005;
    }
  });
  // Scroll noise texture
  texNoise.offset.x += 0.005;
  renderer.render(scene, camera);
}
animate();
