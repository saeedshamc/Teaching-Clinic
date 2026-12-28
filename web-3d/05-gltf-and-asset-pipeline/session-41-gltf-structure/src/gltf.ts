/** glTF/GLB structure parser and inspector. */

export interface GltfAccessor {
  bufferView?: number;
  byteOffset?: number;
  componentType: number;
  count: number;
  type: string;
  normalized?: boolean;
  min?: number[];
  max?: number[];
}

export interface GltfBufferView {
  buffer: number;
  byteOffset?: number;
  byteLength: number;
  byteStride?: number;
  target?: number;
}

export interface GltfBuffer {
  uri?: string;
  byteLength: number;
}

export interface GltfPrimitive {
  attributes: Record<string, number>;
  indices?: number;
  material?: number;
  mode?: number;
  targets?: Record<string, Record<string, number>>[];
}

export interface GltfMesh {
  name?: string;
  primitives: GltfPrimitive[];
}

export interface GltfNode {
  name?: string;
  mesh?: number;
  children?: number[];
  translation?: number[];
  rotation?: number[];
  scale?: number[];
  matrix?: number[];
}

export interface GltfMaterial {
  name?: string;
  pbrMetallicRoughness?: {
    baseColorFactor?: number[];
    baseColorTexture?: { index: number };
    metallicFactor?: number;
    roughnessFactor?: number;
    metallicRoughnessTexture?: { index: number };
  };
  normalTexture?: { index: number };
  occlusionTexture?: { index: number };
  emissiveTexture?: { index: number };
  emissiveFactor?: number[];
  alphaMode?: string;
  doubleSided?: boolean;
}

export interface Gltf {
  asset: { version: string; generator?: string };
  scene?: number;
  scenes?: { nodes?: number[]; name?: string }[];
  nodes?: GltfNode[];
  meshes?: GltfMesh[];
  accessors?: GltfAccessor[];
  bufferViews?: GltfBufferView[];
  buffers?: GltfBuffer[];
  materials?: GltfMaterial[];
  textures?: { source?: number; sampler?: number }[];
  images?: { uri?: string; mimeType?: string; bufferView?: number }[];
  samplers?: { magFilter?: number; minFilter?: number; wrapS?: number; wrapT?: number }[];
  animations?: { name?: string; channels: unknown[]; samplers: unknown[] }[];
  skins?: unknown[];
}

/** Component types in glTF */
export const COMPONENT_TYPES: Record<number, { name: string; size: number }> = {
  5120: { name: "BYTE", size: 1 },
  5121: { name: "UNSIGNED_BYTE", size: 1 },
  5122: { name: "SHORT", size: 2 },
  5123: { name: "UNSIGNED_SHORT", size: 2 },
  5125: { name: "UNSIGNED_INT", size: 4 },
  5126: { name: "FLOAT", size: 4 },
};

/** Accessor types → components per element */
export const ACCESSOR_TYPES: Record<string, number> = {
  SCALAR: 1,
  VEC2: 2,
  VEC3: 3,
  VEC4: 4,
  MAT2: 4,
  MAT3: 9,
  MAT4: 16,
};

/** Primitive modes */
export const PRIMITIVE_MODES: Record<number, string> = {
  0: "POINTS",
  1: "LINES",
  2: "LINE_LOOP",
  3: "LINE_STRIP",
  4: "TRIANGLES",
  5: "TRIANGLE_STRIP",
  6: "TRIANGLE_FAN",
};

/** Parse a GLB file (binary glTF). */
export function parseGLB(buffer: ArrayBuffer): { json: Gltf; binary: ArrayBuffer } {
  const view = new DataView(buffer);
  const magic = view.getUint32(0, true);
  if (magic !== 0x46546c67) throw new Error("Not a GLB file");

  const version = view.getUint32(4, true);
  const length = view.getUint32(8, true);

  // First chunk: JSON
  const jsonLength = view.getUint32(12, true);
  const jsonType = view.getUint32(16, true);
  if (jsonType !== 0x4e4f534a) throw new Error("First chunk must be JSON");

  const jsonBytes = new Uint8Array(buffer, 20, jsonLength);
  const jsonText = new TextDecoder().decode(jsonBytes);
  const json: Gltf = JSON.parse(jsonText);

  // Second chunk: BIN (optional)
  let binary = new ArrayBuffer(0);
  const binOffset = 20 + jsonLength;
  if (binOffset + 8 <= length) {
    const binLength = view.getUint32(binOffset, true);
    const binType = view.getUint32(binOffset + 4, true);
    if (binType === 0x004e4942) { // "BIN"
      binary = buffer.slice(binOffset + 8, binOffset + 8 + binLength);
    }
  }

  return { json, binary };
}

/** Parse glTF JSON (from .gltf file or GLB chunk). */
export function parseGltf(json: unknown): Gltf {
  return json as Gltf;
}

/** Get accessor info — size in bytes, element count. */
export function accessorInfo(gltf: Gltf, index: number): {
  componentType: string;
  componentsPerElement: number;
  count: number;
  byteLength: number;
  byteOffset: number;
} | null {
  const accessor = gltf.accessors?.[index];
  if (!accessor) return null;

  const compType = COMPONENT_TYPES[accessor.componentType];
  if (!compType) return null;

  const componentsPerElement = ACCESSOR_TYPES[accessor.type] ?? 1;
  const byteOffset = accessor.byteOffset ?? 0;
  const byteLength = accessor.count * componentsPerElement * compType.size;

  return {
    componentType: compType.name,
    componentsPerElement,
    count: accessor.count,
    byteLength,
    byteOffset,
  };
}

/** Get bufferView byte range for an accessor. */
export function accessorByteRange(gltf: Gltf, index: number): {
  byteOffset: number;
  byteLength: number;
} | null {
  const accessor = gltf.accessors?.[index];
  if (accessor?.bufferView === undefined) return null;

  const bv = gltf.bufferViews?.[accessor.bufferView];
  if (!bv) return null;

  const byteOffset = (bv.byteOffset ?? 0) + (accessor.byteOffset ?? 0);
  const info = accessorInfo(gltf, index);
  if (!info) return null;

  return { byteOffset, byteLength: info.byteLength };
}

/** Get mesh stats — vertex count, triangle count, material usage. */
export function meshStats(gltf: Gltf): {
  meshCount: number;
  totalVertices: number;
  totalTriangles: number;
  totalPrimitives: number;
  materialsUsed: Set<number>;
} {
  let totalVertices = 0;
  let totalTriangles = 0;
  let totalPrimitives = 0;
  const materialsUsed = new Set<number>();

  for (const mesh of gltf.meshes ?? []) {
    for (const prim of mesh.primitives) {
      totalPrimitives++;
      // Position accessor → vertex count
      const posAccessor = prim.attributes.POSITION;
      if (posAccessor !== undefined && gltf.accessors?.[posAccessor]) {
        totalVertices += gltf.accessors[posAccessor].count;
      }
      // Indices → triangle count
      if (prim.indices !== undefined && gltf.accessors?.[prim.indices]) {
        const idxCount = gltf.accessors[prim.indices].count;
        const mode = prim.mode ?? 4;
        if (mode === 4) totalTriangles += idxCount / 3;
        else if (mode === 5) totalTriangles += idxCount - 2;
      }
      if (prim.material !== undefined) {
        materialsUsed.add(prim.material);
      }
    }
  }

  return {
    meshCount: gltf.meshes?.length ?? 0,
    totalVertices,
    totalTriangles: Math.floor(totalTriangles),
    totalPrimitives,
    materialsUsed,
  };
}

/** Get scene graph stats. */
export function sceneStats(gltf: Gltf): {
  nodeCount: number;
  meshNodes: number;
  maxDepth: number;
  animatedNodes: number;
} {
  const nodes = gltf.nodes ?? [];
  let meshNodes = 0;
  let maxDepth = 0;

  function getDepth(nodeIndex: number, visited = new Set<number>()): number {
    if (visited.has(nodeIndex)) return 0;
    visited.add(nodeIndex);
    const node = nodes[nodeIndex];
    if (!node) return 0;
    if (node.mesh !== undefined) meshNodes++;
    const children = node.children ?? [];
    if (children.length === 0) return 1;
    return 1 + Math.max(...children.map(c => getDepth(c, visited)));
  }

  const scene = gltf.scenes?.[gltf.scene ?? 0];
  const roots = scene?.nodes ?? nodes.map((_, i) => i).filter(i => !nodes.some(n => n.children?.includes(i)));

  for (const root of roots) {
    maxDepth = Math.max(maxDepth, getDepth(root));
  }

  return {
    nodeCount: nodes.length,
    meshNodes,
    maxDepth,
    animatedNodes: gltf.animations?.length ?? 0,
  };
}

/** Get material info. */
export function materialInfo(gltf: Gltf, index: number): {
  name: string;
  baseColor?: number[];
  metallic?: number;
  roughness?: number;
  alphaMode?: string;
  doubleSided?: boolean;
} | null {
  const mat = gltf.materials?.[index];
  if (!mat) return null;

  return {
    name: mat.name ?? `Material ${index}`,
    baseColor: mat.pbrMetallicRoughness?.baseColorFactor,
    metallic: mat.pbrMetallicRoughness?.metallicFactor,
    roughness: mat.pbrMetallicRoughness?.roughnessFactor,
    alphaMode: mat.alphaMode,
    doubleSided: mat.doubleSided,
  };
}

/** Estimate file size breakdown. */
export function sizeBreakdown(gltf: Gltf, binarySize = 0): {
  jsonSize: number;
  binarySize: number;
  textureCount: number;
  imageCount: number;
  animationCount: number;
  skinCount: number;
} {
  return {
    jsonSize: JSON.stringify(gltf).length,
    binarySize,
    textureCount: gltf.textures?.length ?? 0,
    imageCount: gltf.images?.length ?? 0,
    animationCount: gltf.animations?.length ?? 0,
    skinCount: gltf.skins?.length ?? 0,
  };
}
