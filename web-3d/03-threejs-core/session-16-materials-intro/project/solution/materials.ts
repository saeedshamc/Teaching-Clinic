import * as THREE from "three";

/** Material factory — common presets for quick scene building. */
export function createMaterials() {
  return {
    basic: new THREE.MeshBasicMaterial({ color: 0xff0000 }),
    lambert: new THREE.MeshLambertMaterial({ color: 0x00ff00 }),
    phong: new THREE.MeshPhongMaterial({
      color: 0x0000ff, shininess: 100, specular: 0xffffff,
    }),
    standard: new THREE.MeshStandardMaterial({
      color: 0xffff00, roughness: 0.5, metalness: 0.3,
    }),
    physical: new THREE.MeshPhysicalMaterial({
      color: 0xff00ff, roughness: 0.2, metalness: 0.8,
      clearcoat: 1.0, clearcoatRoughness: 0.1,
    }),
    normal: new THREE.MeshNormalMaterial(),
    wireframe: new THREE.MeshBasicMaterial({ wireframe: true, color: 0xffffff }),
    transparent: new THREE.MeshStandardMaterial({
      color: 0x4488ff, transparent: true, opacity: 0.5,
    }),
    emissive: new THREE.MeshStandardMaterial({
      color: 0x222222, emissive: 0xff4400, emissiveIntensity: 2,
    }),
  };
}

/** Apply a material preset to a mesh. */
export function applyMaterial(mesh: THREE.Mesh, mat: THREE.Material): void {
  mesh.material = mat;
}

/** Material comparison info for docs/UI. */
export const MATERIAL_INFO = {
  MeshBasicMaterial: { lighting: false, use: "debug, unlit, UI" },
  MeshLambertMaterial: { lighting: true, use: "cheap diffuse" },
  MeshPhongMaterial: { lighting: true, use: "specular highlights" },
  MeshStandardMaterial: { lighting: true, use: "PBR, most common" },
  MeshPhysicalMaterial: { lighting: true, use: "clearcoat, transmission" },
  MeshNormalMaterial: { lighting: false, use: "debug normals" },
} as const;
