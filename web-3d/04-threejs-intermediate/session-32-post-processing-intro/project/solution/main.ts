import * as THREE from "three";
import {
  createPostPipeline, createShaderPass,
  GrayscaleShader, VignetteShader, ChromaticAberrationShader, PixelateShader,
} from "./postfx";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 3, 12);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.4));
const key = new THREE.DirectionalLight(0xffffff, 1.2);
key.position.set(5, 10, 5);
scene.add(key);

// Colorful scene
const cube = new THREE.Mesh(
  new THREE.BoxGeometry(2, 2, 2),
  new THREE.MeshStandardMaterial({ color: 0x4488ff })
);
cube.position.y = 1;
scene.add(cube);

const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(1.5, 32, 32),
  new THREE.MeshStandardMaterial({ color: 0xff6644 })
);
sphere.position.set(4, 0, 0);
scene.add(sphere);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(30, 30),
  new THREE.MeshStandardMaterial({ color: 0x334455 })
);
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

// Post-processing
const pipeline = createPostPipeline(renderer, scene, camera, {
  width: innerWidth,
  height: innerHeight,
  pixelRatio: Math.min(devicePixelRatio, 2),
});

// Add effects
const grayscale = createShaderPass(GrayscaleShader);
const vignette = createShaderPass(VignetteShader);
const chromatic = createShaderPass(ChromaticAberrationShader);
const pixelate = createShaderPass(PixelateShader);

pipeline.addPass(grayscale);
pipeline.addPass(vignette);
pipeline.addPass(chromatic);
pipeline.addPass(pixelate);

// Toggle effects
let activeEffects = { gray: false, vignette: false, chromatic: false, pixelate: false };
window.addEventListener("keydown", e => {
  const map: Record<string, keyof typeof activeEffects> = {
    g: "gray", v: "vignette", c: "chromatic", p: "pixelate",
  };
  const key = map[e.key];
  if (key) {
    activeEffects[key] = !activeEffects[key];
    grayscale.enabled = activeEffects.gray;
    vignette.enabled = activeEffects.vignette;
    chromatic.enabled = activeEffects.chromatic;
    pixelate.enabled = activeEffects.pixelate;
  }
});

function animate() {
  requestAnimationFrame(animate);
  cube.rotation.y += 0.01;
  sphere.rotation.y += 0.008;
  pipeline.render();
}
animate();
