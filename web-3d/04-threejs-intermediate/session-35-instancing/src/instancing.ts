import * as THREE from "three";

/** InstancedMesh helpers — efficiently render thousands of copies. */

export interface InstanceData {
  position: THREE.Vector3;
  rotation: THREE.Euler;
  scale: THREE.Vector3;
  color?: THREE.Color;
}

/** Create an InstancedMesh from data. */
export function createInstancedMesh(
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  instances: InstanceData[]
): THREE.InstancedMesh {
  const mesh = new THREE.InstancedMesh(geometry, material, instances.length);
  const matrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion();
  const scale = new THREE.Vector3();
  const position = new THREE.Vector3();

  instances.forEach((data, i) => {
    position.copy(data.position);
    quaternion.setFromEuler(data.rotation);
    scale.copy(data.scale);
    matrix.compose(position, quaternion, scale);
    mesh.setMatrixAt(i, matrix);
    if (data.color) {
      mesh.setColorAt(i, data.color);
    }
  });

  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  return mesh;
}

/** Generate grid of instances. */
export function gridInstances(
  count: number,
  size: number,
  spacing: number,
  colorFn?: (x: number, y: number, i: number) => THREE.Color
): InstanceData[] {
  const instances: InstanceData[] = [];
  const cols = Math.ceil(Math.sqrt(count));

  for (let i = 0; i < count; i++) {
    const x = (i % cols) * spacing - (cols * spacing) / 2;
    const z = Math.floor(i / cols) * spacing - (Math.ceil(count / cols) * spacing) / 2;
    instances.push({
      position: new THREE.Vector3(x, size / 2, z),
      rotation: new THREE.Euler(0, 0, 0),
      scale: new THREE.Vector3(size, size, size),
      color: colorFn?.(i % cols, Math.floor(i / cols), i),
    });
  }
  return instances;
}

/** Generate random instances in a volume. */
export function randomInstances(
  count: number,
  bounds: { x: number; y: number; z: number },
  size: number,
  seed = 42
): InstanceData[] {
  // Simple seeded random
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  const instances: InstanceData[] = [];
  for (let i = 0; i < count; i++) {
    instances.push({
      position: new THREE.Vector3(
        (rand() - 0.5) * bounds.x,
        rand() * bounds.y,
        (rand() - 0.5) * bounds.z
      ),
      rotation: new THREE.Euler(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI),
      scale: new THREE.Vector3(size, size, size),
    });
  }
  return instances;
}

/** Update instance transforms — for animation. */
export function updateInstances(
  mesh: THREE.InstancedMesh,
  updater: (index: number, matrix: THREE.Matrix4, time: number) => void
): void {
  const matrix = new THREE.Matrix4();
  const position = new THREE.Vector3();
  const quaternion = new THREE.Quaternion();
  const scale = new THREE.Vector3(1, 1, 1);
  const euler = new THREE.Euler();

  for (let i = 0; i < mesh.count; i++) {
    mesh.getMatrixAt(i, matrix);
    matrix.decompose(position, quaternion, scale);
    euler.setFromQuaternion(quaternion);

    // Call updater — it modifies position/rotation/scale via matrix
    const tempMatrix = new THREE.Matrix4();
    updater(i, tempMatrix, performance.now() / 1000);
    mesh.setMatrixAt(i, tempMatrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
}

/** Calculate memory savings of instancing vs individual meshes. */
export function instancingSavings(
  instanceCount: number,
  geometryVertices: number,
  hasPerInstanceData = true
): {
  individualDrawCalls: number;
  instancedDrawCalls: number;
  memorySaved: number; // approximate bytes
  recommendation: string;
} {
  const individualDrawCalls = instanceCount;
  const instancedDrawCalls = 1;

  // Each draw call ~ overhead, each mesh has transform data
  const perMeshOverhead = 64; // bytes for Object3D transform
  const memorySaved = instanceCount * perMeshOverhead;

  let recommendation = "Use instancing";
  if (instanceCount < 10) recommendation = "Individual meshes fine";
  else if (instanceCount < 100) recommendation = "Instancing recommended";
  else recommendation = "Instancing essential";

  return {
    individualDrawCalls,
    instancedDrawCalls,
    memorySaved,
    recommendation,
  };
}

/** Frustum culling for instanced mesh — check if any instance is visible. */
export function anyInstanceVisible(
  mesh: THREE.InstancedMesh,
  camera: THREE.Camera
): boolean {
  const frustum = new THREE.Frustum();
  const matrix = new THREE.Matrix4();
  camera.updateMatrixWorld();
  frustum.setFromProjectionMatrix(
    new THREE.Matrix4().multiplyMatrices(
      camera.projectionMatrix,
      camera.matrixWorldInverse
    )
  );

  const sphere = new THREE.Sphere();
  const pos = new THREE.Vector3();
  const scale = new THREE.Vector3();
  const quat = new THREE.Quaternion();
  const instanceMatrix = new THREE.Matrix4();

  for (let i = 0; i < mesh.count; i++) {
    mesh.getMatrixAt(i, instanceMatrix);
    instanceMatrix.decompose(pos, quat, scale);
    sphere.center.copy(pos);
    sphere.radius = mesh.geometry.boundingSphere?.radius ?? 1;
    if (frustum.intersectsSphere(sphere)) return true;
  }
  return false;
}
