import * as THREE from "three";

/** Scene graph helpers for building hierarchical objects. */

/** Create a robot built from primitives with proper hierarchy. */
export function createRobot(): THREE.Group {
  const robot = new THREE.Group();
  robot.name = "robot";

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x8899aa, metalness: 0.8, roughness: 0.3 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0xff4444, emissive: 0x220000 });

  // Torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(1, 1.5, 0.6), bodyMat);
  torso.position.y = 1.25;
  torso.name = "torso";
  torso.castShadow = true;
  robot.add(torso);

  // Head (child of torso so it moves together)
  const head = new THREE.Group();
  head.position.y = 2.3;
  head.name = "head";
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 16), bodyMat);
  skull.castShadow = true;
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), accentMat);
  eyeL.position.set(-0.15, 0.05, 0.35);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.15;
  head.add(skull, eyeL, eyeR);
  robot.add(head);

  // Arms (pivot groups at shoulders)
  for (const side of [-1, 1]) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.65, 1.9, 0);
    shoulder.name = side < 0 ? "armL" : "armR";

    const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.7, 8), bodyMat);
    upperArm.position.y = -0.35;
    upperArm.castShadow = true;
    shoulder.add(upperArm);

    const elbow = new THREE.Group();
    elbow.position.y = -0.7;
    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.6, 8), accentMat);
    forearm.position.y = -0.3;
    elbow.add(forearm);
    shoulder.add(elbow);
    shoulder.userData.elbow = elbow;

    robot.add(shoulder);
  }

  // Legs
  for (const side of [-1, 1]) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.25, 0.5, 0);
    hip.name = side < 0 ? "legL" : "legR";

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.5, 8), bodyMat);
    thigh.position.y = -0.25;
    thigh.castShadow = true;
    hip.add(thigh);

    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.5, 8), accentMat);
    shin.position.y = -0.75;
    shin.castShadow = true;
    hip.add(shin);

    robot.add(hip);
  }

  return robot;
}

/** Find a node by name in the scene graph. */
export function findByName(root: THREE.Object3D, name: string): THREE.Object3D | null {
  if (root.name === name) return root;
  for (const child of root.children) {
    const found = findByName(child, name);
    if (found) return found;
  }
  return null;
}

/** Get world position of a node (updates matrices first). */
export function getWorldPosition(obj: THREE.Object3D): THREE.Vector3 {
  obj.updateWorldMatrix(true, false);
  return new THREE.Vector3().setFromMatrixPosition(obj.matrixWorld);
}

/** Print scene graph tree to console. */
export function printSceneGraph(root: THREE.Object3D, indent = ""): void {
  console.log(`${indent}${root.name || root.type} [${root.children.length} children]`);
  for (const child of root.children) {
    printSceneGraph(child, indent + "  ");
  }
}

/** Count total objects in scene graph. */
export function countObjects(root: THREE.Object3D): number {
  let count = 1;
  for (const child of root.children) count += countObjects(child);
  return count;
}
