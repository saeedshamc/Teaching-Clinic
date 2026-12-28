import * as THREE from "three";

/** Memory management utilities for Three.js scenes. */

/** Dispose a single object's GPU resources. */
export function disposeObject(obj: THREE.Object3D): void {
  obj.traverse((child) => {
    if (child instanceof THREE.Mesh || child instanceof THREE.Points || child instanceof THREE.Line) {
      // Geometry
      if (child.geometry) {
        child.geometry.dispose();
      }
      // Material(s)
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      for (const mat of materials) {
        if (mat) disposeMaterial(mat);
      }
    }
  });
}

/** Dispose material and its textures. */
export function disposeMaterial(mat: THREE.Material): void {
  // Dispose textures
  const textureKeys = [
    "map", "normalMap", "roughnessMap", "metalnessMap",
    "emissiveMap", "specularMap", "alphaMap", "aoMap",
    "bumpMap", "displacementMap", "envMap",
  ];

  for (const key of textureKeys) {
    const tex = (mat as any)[key] as THREE.Texture | undefined;
    if (tex) tex.dispose();
  }

  mat.dispose();
}

/** Dispose a scene completely. */
export function disposeScene(scene: THREE.Scene): void {
  scene.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      if (child.geometry) child.geometry.dispose();
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach(m => m && disposeMaterial(m));
    }
  });
  scene.clear();
}

/** Track created resources for batch disposal. */
export class ResourceTracker {
  private geometries = new Set<THREE.BufferGeometry>();
  private materials = new Set<THREE.Material>();
  private textures = new Set<THREE.Texture>();
  private renderTargets = new Set<THREE.WebGLRenderTarget>();

  trackGeometry(geo: THREE.BufferGeometry): THREE.BufferGeometry {
    this.geometries.add(geo);
    return geo;
  }

  trackMaterial(mat: THREE.Material): THREE.Material {
    this.materials.add(mat);
    return mat;
  }

  trackTexture(tex: THREE.Texture): THREE.Texture {
    this.textures.add(tex);
    return tex;
  }

  trackRenderTarget(rt: THREE.WebGLRenderTarget): THREE.WebGLRenderTarget {
    this.renderTargets.add(rt);
    return rt;
  }

  disposeAll(): void {
    this.geometries.forEach(g => g.dispose());
    this.materials.forEach(m => disposeMaterial(m));
    this.textures.forEach(t => t.dispose());
    this.renderTargets.forEach(rt => rt.dispose());
    this.geometries.clear();
    this.materials.clear();
    this.textures.clear();
    this.renderTargets.clear();
  }

  get counts() {
    return {
      geometries: this.geometries.size,
      materials: this.materials.size,
      textures: this.textures.size,
      renderTargets: this.renderTargets.size,
    };
  }
}

/** Auto-dispose helper — registers cleanup on object removal. */
export function autoDispose(obj: THREE.Object3D): () => void {
  const dispose = () => disposeObject(obj);
  obj.addEventListener("removed", dispose);
  return () => obj.removeEventListener("removed", dispose);
}

/** Check for memory leaks — compare renderer.info before/after. */
export function checkMemory(renderer: THREE.WebGLRenderer): {
  geometries: number;
  textures: number;
  programs: number;
} {
  return {
    geometries: renderer.info.memory.geometries,
    textures: renderer.info.memory.textures,
    programs: renderer.info.programs?.length ?? 0,
  };
}

/** Create a mesh with auto-tracking. */
export function createTrackedMesh(
  tracker: ResourceTracker,
  geometry: THREE.BufferGeometry,
  material: THREE.Material
): THREE.Mesh {
  tracker.trackGeometry(geometry);
  tracker.trackMaterial(material);
  return new THREE.Mesh(geometry, material);
}
