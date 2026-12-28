import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

/** Create OrbitControls with sensible defaults. */
export function createOrbitControls(
  camera: THREE.Camera,
  domElement: HTMLElement
): OrbitControls {
  const controls = new OrbitControls(camera, domElement);

  // Sensible defaults
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.rotateSpeed = 0.8;
  controls.zoomSpeed = 1.0;
  controls.panSpeed = 0.8;

  // Limits
  controls.minDistance = 2;
  controls.maxDistance = 50;
  controls.minPolarAngle = 0.1;           // don't go below horizon
  controls.maxPolarAngle = Math.PI / 2 - 0.05; // don't go under ground
  controls.minAzimuthAngle = -Math.PI * 2;
  controls.maxAzimuthAngle = Math.PI * 2;

  // Target
  controls.target.set(0, 1, 0);

  return controls;
}

/** Create controls with auto-rotate for showcase scenes. */
export function createAutoRotateControls(
  camera: THREE.Camera,
  domElement: HTMLElement
): OrbitControls {
  const controls = createOrbitControls(camera, domElement);
  controls.autoRotate = true;
  controls.autoRotateSpeed = 2.0;
  return controls;
}

/** Create controls locked to Y axis (top-down-ish). */
export function createTopDownControls(
  camera: THREE.Camera,
  domElement: HTMLElement
): OrbitControls {
  const controls = createOrbitControls(camera, domElement);
  controls.minPolarAngle = 0.2;
  controls.maxPolarAngle = 0.6; // limit to near-top view
  return controls;
}

/** Disable controls while interacting with UI. */
export function pauseControlsOnUI(controls: OrbitControls, uiElement: HTMLElement): void {
  uiElement.addEventListener("mouseenter", () => { controls.enabled = false; });
  uiElement.addEventListener("mouseleave", () => { controls.enabled = true; });
}

/** Smooth camera transition to a new position. */
export function transitionToPosition(
  camera: THREE.Camera,
  controls: OrbitControls,
  targetPos: THREE.Vector3,
  targetLookAt: THREE.Vector3,
  duration = 1000
): void {
  const startPos = camera.position.clone();
  const startTarget = controls.target.clone();
  const startTime = performance.now();

  function animate() {
    const elapsed = performance.now() - startTime;
    const t = Math.min(1, elapsed / duration);
    const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic

    camera.position.lerpVectors(startPos, targetPos, eased);
    controls.target.lerpVectors(startTarget, targetLookAt, eased);
    controls.update();

    if (t < 1) requestAnimationFrame(animate);
  }
  animate();
}
