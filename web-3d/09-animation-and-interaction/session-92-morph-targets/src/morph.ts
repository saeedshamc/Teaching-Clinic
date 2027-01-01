// Morph target (blendshape) animation system.

export interface MorphTarget {
  name: string;
  influences: number[]; // per-vertex influence weights
}

export interface MorphMesh {
  name: string;
  baseVertices: Float32Array; // base positions [x,y,z, ...]
  targets: MorphTarget[];
  influences: number[]; // current influence per target (0..1)
}

// Create a morph mesh with base geometry and targets.
export function createMorphMesh(
  name: string,
  vertexCount: number,
  targetNames: string[]
): MorphMesh {
  return {
    name,
    baseVertices: new Float32Array(vertexCount * 3),
    targets: targetNames.map((t) => ({ name: t, influences: new Array(vertexCount * 3).fill(0) })),
    influences: new Array(targetNames.length).fill(0),
  };
}

// Set influence for a target by name (0..1, clamped).
export function setMorphInfluence(mesh: MorphMesh, targetName: string, value: number): boolean {
  const idx = mesh.targets.findIndex((t) => t.name === targetName);
  if (idx === -1) return false;
  mesh.influences[idx] = Math.max(0, Math.min(1, value));
  return true;
}

// Compute deformed vertex position: base + sum(influence * targetOffset).
// target.influences[i] holds the offset delta for vertex i (per axis packed as 3 values).
export function deformedVertex(
  mesh: MorphMesh,
  vertexIndex: number,
  axis: 0 | 1 | 2
): number {
  let result = mesh.baseVertices[vertexIndex * 3 + axis];
  for (let t = 0; t < mesh.targets.length; t++) {
    const inf = mesh.influences[t];
    if (inf === 0) continue;
    // influences array stores packed deltas: index*3+axis
    const delta = mesh.targets[t].influences[vertexIndex * 3 + axis];
    result += inf * delta;
  }
  return result;
}

// Lerp influence toward target value.
export function lerpInfluence(mesh: MorphMesh, targetName: string, target: number, t: number): boolean {
  const idx = mesh.targets.findIndex((t) => t.name === targetName);
  if (idx === -1) return false;
  mesh.influences[idx] += (target - mesh.influences[idx]) * t;
  return true;
}

// Facial expression presets: map of target name → influence.
export type Expression = Record<string, number>;

export const EXPRESSIONS: Record<string, Expression> = {
  neutral: {},
  smile: { mouthSmile: 1, cheekRaise: 0.6, eyeSquint: 0.3 },
  frown: { mouthFrown: 1, browDown: 0.8 },
  surprise: { browRaise: 1, eyeWide: 1, mouthOpen: 0.8 },
  blink: { eyeBlink: 1 },
};

// Apply an expression preset (lerp all influences toward preset values).
export function applyExpression(mesh: MorphMesh, exprName: string, t: number): boolean {
  const expr = EXPRESSIONS[exprName];
  if (!expr) return false;
  // First lerp all current targets toward 0, then toward preset values.
  for (let i = 0; i < mesh.targets.length; i++) {
    const name = mesh.targets[i].name;
    const target = expr[name] ?? 0;
    mesh.influences[i] += (target - mesh.influences[i]) * t;
  }
  return true;
}

// Serialize influences for networking/state.
export function serializeInfluences(mesh: MorphMesh): number[] {
  return [...mesh.influences];
}

export function deserializeInfluences(mesh: MorphMesh, values: number[]): void {
  for (let i = 0; i < Math.min(values.length, mesh.influences.length); i++) {
    mesh.influences[i] = Math.max(0, Math.min(1, values[i]));
  }
}
