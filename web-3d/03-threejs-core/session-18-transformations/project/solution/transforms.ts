import * as THREE from "three";

/** Transform utilities for Object3D manipulation. */

/** Move object toward a target position with max speed. */
export function moveTowards(
  obj: THREE.Object3D,
  target: THREE.Vector3,
  maxDelta: number
): void {
  const current = obj.position;
  const diff = new THREE.Vector3().subVectors(target, current);
  const dist = diff.length();
  if (dist <= maxDelta || dist === 0) {
    obj.position.copy(target);
    return;
  }
  obj.position.addScaledVector(diff.normalize(), maxDelta);
}

/** Rotate object to face a target (yaw only). */
export function lookAt2D(obj: THREE.Object3D, target: THREE.Vector3): void {
  const dx = target.x - obj.position.x;
  const dz = target.z - obj.position.z;
  obj.rotation.y = Math.atan2(dx, dz);
}

/** Orbit object around a center point. */
export function orbit(
  obj: THREE.Object3D,
  center: THREE.Vector3,
  radius: number,
  angle: number,
  height: number = 0
): void {
  obj.position.set(
    center.x + Math.cos(angle) * radius,
    center.y + height,
    center.z + Math.sin(angle) * radius
  );
}

/** Smoothly rotate object toward target rotation (slerp). */
export function smoothRotateTo(
  obj: THREE.Object3D,
  targetQuat: THREE.Quaternion,
  alpha: number
): void {
  obj.quaternion.slerp(targetQuat, alpha);
}

/** Scale object uniformly with clamping. */
export function setUniformScale(obj: THREE.Object3D, scale: number, min = 0.1, max = 10): void {
  const s = THREE.MathUtils.clamp(scale, min, max);
  obj.scale.set(s, s, s);
}

/** Lerp position toward target. */
export function lerpPosition(
  obj: THREE.Object3D,
  target: THREE.Vector3,
  t: number
): void {
  obj.position.lerp(target, THREE.MathUtils.clamp(t, 0, 1));
}

/** Set position from spherical coordinates. */
export function setFromSpherical(
  obj: THREE.Object3D,
  radius: number,
  phi: number,   // polar angle from +Y
  theta: number  // azimuthal angle around Y
): void {
  const x = radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  obj.position.set(x, y, z);
}

/** Get object's forward direction (where it faces). */
export function getForward(obj: THREE.Object3D): THREE.Vector3 {
  return new THREE.Vector3(0, 0, 1).applyQuaternion(obj.quaternion);
}

/** Get object's right direction. */
export function getRight(obj: THREE.Object3D): THREE.Vector3 {
  return new THREE.Vector3(1, 0, 0).applyQuaternion(obj.quaternion);
}

/** World-space delta between two objects. */
export function worldDelta(from: THREE.Object3D, to: THREE.Object3D): THREE.Vector3 {
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  from.getWorldPosition(a);
  to.getWorldPosition(b);
  return new THREE.Vector3().subVectors(b, a);
}
