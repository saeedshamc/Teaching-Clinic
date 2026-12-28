import * as THREE from "three";
import { disposeObject, ResourceTracker } from "./memory";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 5, 12);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.5));
const key = new THREE.DirectionalLight(0xffffff, 1);
key.position.set(5, 10, 5);
scene.add(key);

const tracker = new ResourceTracker();
let spawnTimer = 0;
let objects: THREE.Mesh[] = [];

function spawnCube() {
  const geo = tracker.trackGeometry(new THREE.BoxGeometry(1, 1, 1));
  const mat = tracker.trackMaterial(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color().setHSL(Math.random(), 0.8, 0.5),
      roughness: 0.5,
    })
  );
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(
    (Math.random() - 0.5) * 10,
    Math.random() * 5,
    (Math.random() - 0.5) * 10
  );
  mesh.castShadow = true;
  scene.add(mesh);
  objects.push(mesh);
  return mesh;
}

// Spawn cubes periodically
spawnTimer = setInterval(() => {
  spawnCube();
  // Remove oldest if too many
  if (objects.length > 20) {
    const old = objects.shift()!;
    scene.remove(old);
    disposeObject(old); // free GPU memory
  }
}, 1000);

// Stats display
const statsEl = document.createElement("div");
statsEl.style.cssText = "position:fixed;top:10px;left:10px;background:rgba(0,0,0,0.7);color:#fff;font-family:monospace;padding:8px;";
document.body.appendChild(statsEl);

function animate() {
  requestAnimationFrame(animate);
  objects.forEach((obj, i) => {
    obj.rotation.y += 0.01 * (i % 3 + 1);
  });

  const mem = {
    geos: renderer.info.memory.geometries,
    texs: renderer.info.memory.textures,
    objs: objects.length,
    tracked: tracker.counts,
  };
  statsEl.textContent = JSON.stringify(mem, null, 2);

  renderer.render(scene, camera);
}
animate();
