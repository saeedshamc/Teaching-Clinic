import * as THREE from "three";

/** LOD helpers — Level of Detail for performance. */

/** Create a THREE.LOD object with multiple levels. */
export function createLOD(
  levels: { distance: number; object: THREE.Object3D }[]
): THREE.LOD {
  const lod = new THREE.LOD();
  for (const level of levels) {
    lod.addLevel(level.object, level.distance);
  }
  return lod;
}

/** Generate LOD levels from a single geometry — decreasing detail. */
export function geometryLODs(
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  distances: number[] = [0, 50, 100, 200]
): { object: THREE.Object3D; distance: number; vertexCount: number }[] {
  const levels: { object: THREE.Object3D; distance: number; vertexCount: number }[] = [];

  for (let i = 0; i < distances.length; i++) {
    const detail = Math.max(1, Math.floor(distances.length - i));
    const lodGeo = simplifyGeometry(geometry, detail);
    const mesh = new THREE.Mesh(lodGeo, material);
    levels.push({
      object: mesh,
      distance: distances[i],
      vertexCount: lodGeo.attributes.position.count,
    });
  }

  return levels;
}

/** Simplify geometry by reducing segments — for LOD generation. */
function simplifyGeometry(
  geometry: THREE.BufferGeometry,
  detail: number
): THREE.BufferGeometry {
  // For demo — in production use meshoptimizer or manual retopology
  // This creates a simpler version by reducing segments for common geometries
  const pos = geometry.attributes.position;
  if (pos.count < 100) return geometry.clone();

  // Simple approach: use lower segment count for primitives
  // For arbitrary geometry, you'd need mesh simplification library
  return geometry.clone(); // placeholder — real impl needs simplification
}

/** Calculate optimal LOD distances based on screen size. */
export function lodDistances(
  objectSize: number,
  minScreenPixels = 50,
  maxScreenPixels = 500,
  fov = 60,
  screenHeight = 1080
): number[] {
  // Distance where object appears at minScreenPixels
  const minDist = (objectSize * screenHeight) / (2 * Math.tan(fov * Math.PI / 360) * minScreenPixels);
  // Distance where object appears at maxScreenPixels
  const maxDist = (objectSize * screenHeight) / (2 * Math.tan(fov * Math.PI / 360) * maxScreenPixels);

  // Generate distances between min and max
  const distances: number[] = [];
  const steps = 4;
  for (let i = 0; i < steps; i++) {
    distances.push(minDist + (maxDist - minDist) * (i / (steps - 1)));
  }
  return distances.sort((a, b) => a - b);
}

/** LOD performance analysis — estimate savings. */
export function lodSavings(
  levels: { vertexCount: number; distance: number }[],
  cameraDistances: number[]
): {
  totalVerticesWithoutLOD: number;
  totalVerticesWithLOD: number;
  savings: number;
  savingsPercent: number;
} {
  const highDetail = levels[0].vertexCount;

  let withoutLOD = 0;
  let withLOD = 0;

  for (const dist of cameraDistances) {
    withoutLOD += highDetail;
    // Find appropriate LOD level
    const level = levels.find(l => dist <= l.distance) ?? levels[levels.length - 1];
    withLOD += level.vertexCount;
  }

  const savings = withoutLOD - withLOD;
  const savingsPercent = withoutLOD > 0 ? (savings / withoutLOD) * 100 : 0;

  return {
    totalVerticesWithoutLOD: withoutLOD,
    totalVerticesWithLOD: withLOD,
    savings,
    savingsPercent,
  };
}

/** Billboard LOD — switch to sprite at far distance. */
export function createBillboardLOD(
  mesh: THREE.Object3D,
  texture: THREE.Texture,
  switchDistance = 100
): THREE.LOD {
  const lod = new THREE.LOD();

  // Near: full mesh
  lod.addLevel(mesh, 0);

  // Far: billboard sprite
  const material = new THREE.SpriteMaterial({ map: texture });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(1, 1, 1);
  lod.addLevel(sprite, switchDistance);

  return lod;
}

/** HLOD — Hierarchical LOD for grouped objects. */
export class HLOD {
  private lods: THREE.LOD[] = [];
  private group = new THREE.Group();

  addCluster(objects: THREE.Object3D[], center: THREE.Vector3, radius: number): void {
    const lod = new THREE.LOD();

    // High detail: individual objects
    const highGroup = new THREE.Group();
    objects.forEach(obj => highGroup.add(obj));
    lod.addLevel(highGroup, 0);

    // Low detail: single merged mesh (simplified)
    // In production, merge geometries
    const lowMesh = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0x888888 })
    );
    lod.addLevel(lowMesh, radius * 2);

    lod.position.copy(center);
    this.lods.push(lod);
    this.group.add(lod);
  }

  getObject(): THREE.Group {
    return this.group;
  }

  update(camera: THREE.Camera): void {
    this.lods.forEach(lod => lod.update(camera));
  }
}
