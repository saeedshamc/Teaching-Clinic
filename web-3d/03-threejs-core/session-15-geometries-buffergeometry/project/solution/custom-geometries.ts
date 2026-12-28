import * as THREE from "three";

/** Custom BufferGeometry helpers — procedural shapes. */

/** Create a custom pyramid geometry (square base + apex). */
export function createPyramidGeometry(size = 1): THREE.BufferGeometry {
  const h = size * 0.866; // height for equilateral-ish
  const positions: number[] = [];
  const indices: number[] = [];

  // Base corners (y=0)
  const base = [
    [-size/2, 0, -size/2],
    [ size/2, 0, -size/2],
    [ size/2, 0,  size/2],
    [-size/2, 0,  size/2],
  ];
  const apex = [0, h, 0];

  // 4 triangular sides
  for (let i = 0; i < 4; i++) {
    const next = (i + 1) % 4;
    const v = [base[i], base[next], apex];
    for (const p of v) positions.push(...p);
    indices.push(i * 3, i * 3 + 1, i * 3 + 2);
  }

  // Base (two triangles)
  positions.push(...base[0], ...base[2], ...base[1]);
  positions.push(...base[0], ...base[3], ...base[2]);
  const baseStart = positions.length / 3 - 6;
  indices.push(baseStart, baseStart + 2, baseStart + 1);
  indices.push(baseStart, baseStart + 3, baseStart + 5);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Create a wave plane geometry (custom vertex displacement). */
export function createWavePlaneGeometry(
  width = 10, height = 10, segments = 32, amplitude = 0.5, frequency = 2
): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(width, height, segments, segments);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    pos.setZ(i, Math.sin(x * frequency) * Math.cos(y * frequency) * amplitude);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/** Create a spiral tube (procedural curve → tube). */
export function createSpiralGeometry(
  turns = 5, radius = 3, tubeRadius = 0.1, tubularSegments = 200
): THREE.TubeGeometry {
  class SpiralCurve extends THREE.Curve<THREE.Vector3> {
    getPoint(t: number): THREE.Vector3 {
      const angle = t * Math.PI * 2 * turns;
      const r = radius * (1 - t * 0.5); // taper
      return new THREE.Vector3(
        Math.cos(angle) * r,
        t * 10 - 5,
        Math.sin(angle) * r
      );
    }
  }
  return new THREE.TubeGeometry(new SpiralCurve(), tubularSegments, tubeRadius, 8);
}

/** Create a custom arrow geometry (shaft + cone head). */
export function createArrowGeometry(length = 2, headLength = 0.4, radius = 0.05): THREE.BufferGeometry {
  const shaftGeo = new THREE.CylinderGeometry(radius, radius, length - headLength, 8);
  shaftGeo.translate(0, (length - headLength) / 2, 0);

  const headGeo = new THREE.ConeGeometry(radius * 3, headLength, 8);
  headGeo.translate(0, length - headLength / 2, 0);

  // Merge manually
  const merged = mergeGeometries([shaftGeo, headGeo]);
  return merged;
}

/** Minimal geometry merge (positions + normals + uvs). */
function mergeGeometries(geos: THREE.BufferGeometry[]): THREE.BufferGeometry {
  let vertexCount = 0;
  let indexCount = 0;
  for (const g of geos) {
    vertexCount += g.attributes.position.count;
    indexCount += g.index ? g.index.count : 0;
  }

  const positions = new Float32Array(vertexCount * 3);
  const normals = new Float32Array(vertexCount * 3);
  const uvs = new Float32Array(vertexCount * 2);
  const indices = new Uint32Array(indexCount);

  let vOffset = 0, iOffset = 0;
  for (const g of geos) {
    const pos = g.attributes.position;
    const nor = g.attributes.normal;
    const uv = g.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      positions[(vOffset + i) * 3] = pos.getX(i);
      positions[(vOffset + i) * 3 + 1] = pos.getY(i);
      positions[(vOffset + i) * 3 + 2] = pos.getZ(i);
      if (nor) {
        normals[(vOffset + i) * 3] = nor.getX(i);
        normals[(vOffset + i) * 3 + 1] = nor.getY(i);
        normals[(vOffset + i) * 3 + 2] = nor.getZ(i);
      }
      if (uv) {
        uvs[(vOffset + i) * 2] = uv.getX(i);
        uvs[(vOffset + i) * 2 + 1] = uv.getY(i);
      }
    }
    if (g.index) {
      for (let i = 0; i < g.index.count; i++) {
        indices[iOffset + i] = g.index.getX(i) + vOffset;
      }
      iOffset += g.index.count;
    }
    vOffset += pos.count;
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  merged.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  merged.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  merged.setIndex(new THREE.BufferAttribute(indices, 1));
  return merged;
}
