import * as THREE from "three";

/** Raycasting utilities for object picking. */

/** Convert mouse event to normalized device coordinates (NDC). */
export function getNDC(
  event: MouseEvent | PointerEvent | Touch,
  element: HTMLElement
): THREE.Vector2 {
  const rect = element.getBoundingClientRect();
  let x: number, y: number;
  if ("touches" in event) {
    x = event.touches[0].clientX;
    y = event.touches[0].clientY;
  } else {
    x = (event as MouseEvent).clientX;
    y = (event as MouseEvent).clientY;
  }
  return new THREE.Vector2(
    ((x - rect.left) / rect.width) * 2 - 1,
    -((y - rect.top) / rect.height) * 2 + 1
  );
}

/** Raycast from camera through mouse position. */
export function raycastFromMouse(
  camera: THREE.Camera,
  mouse: THREE.Vector2,
  objects: THREE.Object3D[]
): THREE.Intersection[] {
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(mouse, camera);
  return raycaster.intersectObjects(objects, true);
}

/** Raycast a single object. */
export function raycastObject(
  camera: THREE.Camera,
  mouse: THREE.Vector2,
  object: THREE.Object3D
): THREE.Intersection | null {
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(mouse, camera);
  const hits = raycaster.intersectObject(object, true);
  return hits.length > 0 ? hits[0] : null;
}

/** Get all intersected objects with their data. */
export function pickObject(
  camera: THREE.Camera,
  event: PointerEvent,
  domElement: HTMLElement,
  objects: THREE.Object3D[]
): THREE.Intersection | null {
  const ndc = getNDC(event, domElement);
  const hits = raycastFromMouse(camera, ndc, objects);
  return hits.length > 0 ? hits[0] : null;
}

/** Check if point is inside a mesh (for drag detection). */
export function isPointerOver(
  camera: THREE.Camera,
  event: PointerEvent,
  domElement: HTMLElement,
  object: THREE.Object3D
): boolean {
  return pickObject(camera, event, domElement, [object]) !== null;
}

/** Create a ray line helper for debugging. */
export function createRayDebug(
  camera: THREE.Camera,
  mouse: THREE.Vector2
): { ray: THREE.Ray; line: THREE.Line } {
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(mouse, camera);

  const points = [
    raycaster.ray.origin,
    raycaster.ray.origin.clone().add(raycaster.ray.direction.clone().multiplyScalar(10)),
  ];
  const geo = new THREE.BufferGeometry().setFromPoints(points);
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xffff00 }));
  return { ray: raycaster.ray, line };
}

/** Highlight an object on hover. */
export function setupHoverHighlight(
  camera: THREE.Camera,
  domElement: HTMLElement,
  objects: THREE.Object3D[],
  onHover?: (obj: THREE.Object3D | null) => void
): () => void {
  let hovered: THREE.Object3D | null = null;

  const handler = (event: PointerEvent) => {
    const hit = pickObject(camera, event, domElement, objects);
    const obj = hit?.object ?? null;

    if (obj !== hovered) {
      if (hovered) {
        // Restore original material/emissive
        const mat = (hovered as THREE.Mesh).material as THREE.MeshStandardMaterial;
        if (mat?.emissive) mat.emissive.setHex(0x000000);
      }
      if (obj) {
        const mat = (obj as THREE.Mesh).material as THREE.MeshStandardMaterial;
        if (mat?.emissive) mat.emissive.setHex(0x333333);
      }
      hovered = obj;
      onHover?.(obj);
    }
  };

  domElement.addEventListener("pointermove", handler);
  return () => domElement.removeEventListener("pointermove", handler);
}

/** Click-to-select with callback. */
export function setupClickSelect(
  camera: THREE.Camera,
  domElement: HTMLElement,
  objects: THREE.Object3D[],
  onSelect: (obj: THREE.Object3D | null) => void
): () => void {
  const handler = (event: PointerEvent) => {
    const hit = pickObject(camera, event, domElement, objects);
    onSelect(hit?.object ?? null);
  };
  domElement.addEventListener("click", handler);
  return () => domElement.removeEventListener("click", handler);
}
