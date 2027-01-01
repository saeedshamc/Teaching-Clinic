// Frustum culling — sphere-vs-frustum test.
// A sphere is visible iff its center's distance to every frustum plane
// is >= -radius (plane normal points inward).

export interface Plane { nx: number; ny: number; nz: number; d: number; }
// Plane: nx*x + ny*y + nz*z + d >= 0 means "inside".

export interface Sphere { x: number; y: number; z: number; r: number; }

export function sphereVisible(s: Sphere, planes: Plane[]): boolean {
  for (const p of planes) {
    const dist = p.nx * s.x + p.ny * s.y + p.nz * s.z + p.d;
    if (dist < -s.r) return false;
  }
  return true;
}

// Perspective camera frustum planes from view matrix.
// viewProj = projection * view; planes extracted from its rows.
export function frustumPlanesFromViewProj(m: number[]): Plane[] {
  const p = (i: number, j: number) => m[i * 4 + j];
  const planes: Plane[] = [];
  // rows of m give planes (column-major indexing used consistently)
  const combos: [number[], number][] = [
    [[p(3,0), p(3,1), p(3,2)], p(3,3)], // left? use standard extraction below
  ];
  void combos;
  // Standard extraction (row-major assumption):
  const rows = [
    [m[0], m[4], m[8], m[12]],
    [m[1], m[5], m[9], m[13]],
    [m[2], m[6], m[10], m[14]],
    [m[3], m[7], m[11], m[15]],
  ];
  const extract = (a: number[], b: number[], sign: 1 | -1): Plane => {
    const nx = a[0] * sign + b[0];
    const ny = a[1] * sign + b[1];
    const nz = a[2] * sign + b[2];
    const d = a[3] * sign + b[3];
    const len = Math.hypot(nx, ny, nz) || 1;
    return { nx: nx / len, ny: ny / len, nz: nz / len, d: d / len };
  };
  // row3 ± row0/1/2 gives the four side planes; near/far from rows 2,3
  planes.push(extract(rows[3], rows[0], 1));  // left
  planes.push(extract(rows[3], rows[0], -1)); // right
  planes.push(extract(rows[3], rows[1], 1));  // bottom
  planes.push(extract(rows[3], rows[1], -1)); // top
  planes.push(extract(rows[3], rows[2], 1));  // near
  planes.push(extract(rows[3], rows[2], -1)); // far
  return planes;
}

// Orthographic frustum (simpler: axis-aligned box test)
export function sphereInOrthoBox(s: Sphere, box: { minX: number; maxX: number; minY: number; maxY: number; minZ: number; maxZ: number }): boolean {
  return (
    s.x + s.r >= box.minX && s.x - s.r <= box.maxX &&
    s.y + s.r >= box.minY && s.y - s.r <= box.maxY &&
    s.z + s.r >= box.minZ && s.z - s.r <= box.maxZ
  );
}

// Occlusion culling — conservative: sample rays from camera to object.
// Returns true if occluded. Uses a heightfield/occluder set for simplicity.
export interface Occluder { x: number; y: number; z: number; radius: number; }

export function isOccluded(cam: { x: number; y: number; z: number }, obj: Sphere, occluders: Occluder[]): boolean {
  // For each occluder, check if segment camera->object passes within radius.
  const dx = obj.x - cam.x, dy = obj.y - cam.y, dz = obj.z - cam.z;
  const len2 = dx * dx + dy * dy + dz * dz;
  if (len2 === 0) return false;
  for (const o of occluders) {
    const ox = o.x - cam.x, oy = o.y - cam.y, oz = o.z - cam.z;
    // project occluder center onto segment
    const t = (ox * dx + oy * dy + oz * dz) / len2;
    if (t <= 0 || t >= 1) continue; // occluder must be between
    const px = cam.x + t * dx, py = cam.y + t * dy, pz = cam.z + t * dz;
    const dist2 = (o.x - px) ** 2 + (o.y - py) ** 2 + (o.z - pz) ** 2;
    // occluder blocks if its radius + object radius covers the object
    if (Math.sqrt(dist2) < o.radius && t < 0.9) return true;
  }
  return false;
}

// LOD levels — pick level by distance.
export interface LodLevel { maxDistance: number; detail: number; } // detail = triangle budget factor

export function pickLod(dist: number, levels: LodLevel[]): number {
  for (let i = 0; i < levels.length; i++) {
    if (dist <= levels[i].maxDistance) return i;
  }
  return levels.length - 1;
}

// Screen-space LOD: pixel size of object at distance.
export function screenSizePixels(objectSize: number, distance: number, fovDeg: number, viewportHeight: number): number {
  const fovRad = (fovDeg * Math.PI) / 180;
  const visibleHeight = 2 * distance * Math.tan(fovRad / 2);
  return (objectSize / visibleHeight) * viewportHeight;
}

// Hysteresis LOD — avoid flickering at boundaries.
export class LodHysteresis {
  private current = 0;
  constructor(private levels: LodLevel[], private hysteresis = 0.1) {}
  update(dist: number): number {
    // Only switch if clearly past boundary (±10%)
    const next = pickLod(dist, this.levels);
    if (next !== this.current) {
      const boundary = this.levels[Math.min(next, this.current)].maxDistance;
      const margin = boundary * this.hysteresis;
      // increasing distance: need dist > boundary + margin to switch up
      // decreasing distance: need dist < boundary - margin to switch down
      if (next > this.current && dist < boundary + margin) return this.current;
      if (next < this.current && dist > boundary - margin) return this.current;
      this.current = next;
    }
    return this.current;
  }
}
