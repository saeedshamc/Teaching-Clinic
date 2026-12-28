import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

/** Model loading and inspection helpers. */

export interface LoadedModel {
  scene: THREE.Group;
  animations: THREE.AnimationClip[];
  cameras: THREE.Camera[];
  lights: THREE.Light[];
  meshes: THREE.Mesh[];
  materials: THREE.Material[];
  textures: THREE.Texture[];
  boundingBox: THREE.Box3;
  boundingSphere: THREE.Sphere;
}

/** Load a glTF model with progress tracking. */
export async function loadModel(
  url: string,
  onProgress?: (progress: number) => void
): Promise<LoadedModel> {
  const loader = new GLTFLoader();

  // Setup Draco decoder for compressed models
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
  loader.setDRACOLoader(dracoLoader);

  // Setup Meshopt decoder
  loader.setMeshoptDecoder(MeshoptDecoder);

  return new Promise((resolve, reject) => {
    loader.load(
      url,
      (gltf) => {
        const model = inspectModel(gltf.scene, gltf.animations);
        resolve(model);
      },
      (event) => {
        if (onProgress && event.total) {
          onProgress(event.loaded / event.total);
        }
      },
      reject
    );
  });
}

/** Inspect a loaded model — collect all components. */
export function inspectModel(
  scene: THREE.Object3D,
  animations: THREE.AnimationClip[] = []
): LoadedModel {
  const meshes: THREE.Mesh[] = [];
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();
  const cameras: THREE.Camera[] = [];
  const lights: THREE.Light[] = [];

  scene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      meshes.push(obj);
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach(m => {
        materials.add(m);
        // Collect textures from material
        for (const value of Object.values(m)) {
          if (value instanceof THREE.Texture) textures.add(value);
          if (value && typeof value === "object" && "map" in value) {
            const map = (value as any).map;
            if (map instanceof THREE.Texture) textures.add(map);
          }
        }
      });
    }
    if (obj instanceof THREE.Camera) cameras.push(obj);
    if (obj instanceof THREE.Light) lights.push(obj);
  });

  // Compute bounding box
  const boundingBox = new THREE.Box3().setFromObject(scene);
  const boundingSphere = new THREE.Sphere();
  boundingBox.getBoundingSphere(boundingSphere);

  return {
    scene,
    animations,
    cameras,
    lights,
    meshes,
    materials: [...materials],
    textures: [...textures],
    boundingBox,
    boundingSphere,
  };
}

/** Print model info to console. */
export function printModelInfo(model: LoadedModel): void {
  console.log("=== Model Info ===");
  console.log(`Meshes: ${model.meshes.length}`);
  console.log(`Materials: ${model.materials.length}`);
  console.log(`Textures: ${model.textures.length}`);
  console.log(`Animations: ${model.animations.length}`);
  console.log(`Cameras: ${model.cameras.length}`);
  console.log(`Lights: ${model.lights.length}`);
  console.log(`Bounding box: ${model.boundingBox.min.toArray()} → ${model.boundingBox.max.toArray()}`);
  console.log(`Bounding sphere radius: ${model.boundingSphere.radius.toFixed(2)}`);
}

/** Center and scale model to fit in unit box. */
export function normalizeModel(model: LoadedModel, targetSize = 1): void {
  const size = model.boundingBox.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z);
  const scale = targetSize / maxDim;
  model.scene.scale.setScalar(scale);

  // Center at origin
  const center = model.boundingBox.getCenter(new THREE.Vector3());
  model.scene.position.sub(center.multiplyScalar(scale));
}

/** Get animation names and durations. */
export function animationInfo(clips: THREE.AnimationClip[]): {
  name: string;
  duration: number;
  tracks: number;
}[] {
  return clips.map(clip => ({
    name: clip.name,
    duration: clip.duration,
    tracks: clip.tracks.length,
  }));
}

/** Find nodes by name pattern. */
export function findNodes(
  root: THREE.Object3D,
  pattern: RegExp
): THREE.Object3D[] {
  const results: THREE.Object3D[] = [];
  root.traverse(obj => {
    if (pattern.test(obj.name)) results.push(obj);
  });
  return results;
}

/** Get world-space bounding box of a subtree. */
export function subtreeBounds(object: THREE.Object3D): THREE.Box3 {
  const box = new THREE.Box3();
  object.traverse(obj => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.computeBoundingBox();
      if (obj.geometry.boundingBox) {
        const meshBox = obj.geometry.boundingBox.clone();
        meshBox.applyMatrix4(obj.matrixWorld);
        box.union(meshBox);
      }
    }
  });
  return box;
}

/** Estimate model complexity score. */
export function complexityScore(model: LoadedModel): {
  score: number;
  rating: "low" | "medium" | "high" | "extreme";
  breakdown: { vertices: number; materials: number; textures: number; animations: number };
} {
  let totalVertices = 0;
  model.meshes.forEach(mesh => {
    const geo = mesh.geometry;
    totalVertices += geo.attributes.position?.count ?? 0;
  });

  const breakdown = {
    vertices: totalVertices,
    materials: model.materials.length,
    textures: model.textures.length,
    animations: model.animations.length,
  };

  // Weighted score
  const score =
    Math.min(totalVertices / 10000, 10) * 2 +
    model.materials.length * 1 +
    model.textures.length * 1.5 +
    model.animations.length * 2;

  let rating: "low" | "medium" | "high" | "extreme" = "low";
  if (score > 15) rating = "extreme";
  else if (score > 8) rating = "high";
  else if (score > 3) rating = "medium";

  return { score, rating, breakdown };
}

/** Create a loading manager for multiple models. */
export function createLoadingManager(
  onProgress?: (loaded: number, total: number) => void
): THREE.LoadingManager {
  const manager = new THREE.LoadingManager();
  manager.onProgress = (url, loaded, total) => {
    onProgress?.(loaded, total);
  };
  return manager;
}
