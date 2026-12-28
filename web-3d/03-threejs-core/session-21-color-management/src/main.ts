import * as THREE from "three";
import { configureColorManagement, toneMappingInfo, TONE_MAPPINGS } from "./color";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 3, 12);
camera.lookAt(0, 0, 0);
const renderer = new THREE.WebGLRenderer({ antialias: true });
configureColorManagement(renderer);
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.3));
const key = new THREE.DirectionalLight(0xffffff, 2.0); // high intensity for HDR
key.position.set(5, 10, 5);
scene.add(key);

// HDR-ish spheres with emissive
const colors = [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff00ff, 0x00ffff];
colors.forEach((hex, i) => {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.8, 32, 32),
    new THREE.MeshStandardMaterial({
      color: hex,
      emissive: hex,
      emissiveIntensity: 0.5,
      roughness: 0.3,
      metalness: 0.5,
    })
  );
  const angle = (i / colors.length) * Math.PI * 2;
  mesh.position.set(Math.cos(angle) * 3, 0, Math.sin(angle) * 3);
  scene.add(mesh);
});

// Tone mapping switcher
let tmIndex = 0;
const tmNames = Object.keys(TONE_MAPPINGS);
window.addEventListener("keydown", e => {
  if (e.key === "t") {
    tmIndex = (tmIndex + 1) % tmNames.length;
    renderer.toneMapping = TONE_MAPPINGS[tmNames[tmIndex] as keyof typeof TONE_MAPPINGS];
    console.log("Tone mapping:", tmNames[tmIndex]);
  }
});

function animate() {
  requestAnimationFrame(animate);
  scene.children.forEach(c => {
    if (c instanceof THREE.Mesh) c.rotation.y += 0.01;
  });
  renderer.render(scene, camera);
}
animate();
