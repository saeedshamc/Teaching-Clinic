import * as THREE from "three";
import { createRobot, findByName, getWorldPosition, countObjects } from "./scene-graph";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 3, 8);
camera.lookAt(0, 1.5, 0);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.5));
const key = new THREE.DirectionalLight(0xffffff, 1);
key.position.set(5, 10, 5);
key.castShadow = true;
scene.add(key);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 20),
  new THREE.MeshStandardMaterial({ color: 0x223344 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const robot = createRobot();
scene.add(robot);

const head = findByName(robot, "head") as THREE.Group;
const armL = findByName(robot, "armL") as THREE.Group;
const armR = findByName(robot, "armR") as THREE.Group;

console.log("Objects in scene:", countObjects(scene));

function animate() {
  requestAnimationFrame(animate);
  const t = performance.now() / 1000;

  // Wave arms
  if (armL) armL.rotation.z = Math.sin(t * 2) * 0.5;
  if (armR) armR.rotation.z = -Math.sin(t * 2) * 0.5;

  // Nod head
  if (head) head.rotation.x = Math.sin(t * 3) * 0.2;

  // Bob robot
  robot.position.y = Math.abs(Math.sin(t * 2)) * 0.2;

  renderer.render(scene, camera);
}
animate();
