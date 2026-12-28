import * as THREE from "three";
import { createPBRMaterial, PBR_PRESETS, createComparisonPanel } from "./pbr";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 4, 15);
camera.lookAt(0, 1, 0);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// Environment for PBR reflections
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironmentScene(), 0.04).texture;

function RoomEnvironmentScene(): THREE.Scene {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x334455);
  // Simple gradient environment
  const geo = new THREE.SphereGeometry(50, 32, 32);
  const mat = new THREE.MeshBasicMaterial({ side: THREE.BackSide });
  // Gradient via vertex colors
  const colors: number[] = [];
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i) / 50;
    const c = new THREE.Color().setHSL(0.6, 0.3, 0.1 + (y + 1) * 0.3);
    colors.push(c.r, c.g, c.b);
  }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  mat.vertexColors = true;
  envScene.add(new THREE.Mesh(geo, mat));
  return envScene;
}

scene.add(new THREE.AmbientLight(0xffffff, 0.2));
const key = new THREE.DirectionalLight(0xffffff, 1.5);
key.position.set(5, 10, 5);
key.castShadow = true;
scene.add(key);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 40),
  new THREE.MeshStandardMaterial({ color: 0x1a2a3a, roughness: 0.9 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// PBR comparison spheres
const presets = ["plastic", "metal", "chrome", "gold", "rubber", "glass", "carPaint", "ceramic"] as const;
createComparisonPanel(scene, [...presets]);

// Interactive: click to cycle material on selected sphere
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
let selected: THREE.Mesh | null = null;

renderer.domElement.addEventListener("click", (e) => {
  mouse.x = (e.clientX / innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / innerHeight) * 2 + 1;
  raycaster.setFromCamera(mouse, camera);
  const hits = raycaster.intersectObjects(scene.children, true);
  if (hits.length > 0) {
    selected = hits[0].object as THREE.Mesh;
    console.log("Selected:", selected.userData.preset);
  }
});

function animate() {
  requestAnimationFrame(animate);
  scene.children.forEach(c => {
    if (c instanceof THREE.Mesh && c.geometry instanceof THREE.SphereGeometry) {
      c.rotation.y += 0.005;
    }
  });
  renderer.render(scene, camera);
}
animate();
