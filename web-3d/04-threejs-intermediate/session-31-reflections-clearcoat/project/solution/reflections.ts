import * as THREE from "three";

/** Reflection and clearcoat material helpers. */

/** Create a car paint material with clearcoat. */
export function createCarPaint(color: number, metalness = 0.3, roughness = 0.3): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color,
    metalness,
    roughness,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  });
}

/** Create a chrome/metallic reflection material. */
export function createChrome(): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 1.0,
    roughness: 0.02,
    envMapIntensity: 1.5,
  });
}

/** Create a mirror material. */
export function createMirror(): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 1.0,
    roughness: 0.0,
    envMapIntensity: 2.0,
  });
}

/** Create a glass material with reflections. */
export function createGlass(
  color = 0xffffff,
  roughness = 0.05,
  transmission = 0.9
): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color,
    metalness: 0.0,
    roughness,
    transmission,
    thickness: 0.5,
    ior: 1.5,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.2,
  });
}

/** Create a ceramic/glazed material. */
export function createCeramic(color: number): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color,
    metalness: 0.0,
    roughness: 0.15,
    clearcoat: 0.8,
    clearcoatRoughness: 0.1,
  });
}

/** Create a lacquered wood material. */
export function createLacquer(color: number): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color,
    metalness: 0.0,
    roughness: 0.3,
    clearcoat: 0.6,
    clearcoatRoughness: 0.2,
  });
}

/** Per-material env map intensity control. */
export function setEnvIntensity(material: THREE.Material, intensity: number): void {
  (material as THREE.MeshStandardMaterial).envMapIntensity = intensity;
}

/** Create a material comparison for reflections. */
export function createReflectionComparison(scene: THREE.Scene): THREE.Group {
  const group = new THREE.Group();
  const materials = [
    createCarPaint(0xcc0000),
    createChrome(),
    createMirror(),
    createGlass(),
    createCeramic(0x3366cc),
    createLacquer(0x8b6914),
  ];

  materials.forEach((mat, i) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.8, 32, 32), mat);
    mesh.position.set((i - 2.5) * 2.5, 0.8, 0);
    mesh.castShadow = true;
    group.add(mesh);
  });

  scene.add(group);
  return group;
}

/** Clearcoat parameter guide. */
export const CLEARCOAT_GUIDE = {
  clearcoat: "0-1, 추가 glossy layer — car paint، varnish، lacquer",
  clearcoatRoughness: "0-1, roughness of the clearcoat layer",
  note: "Clearcoat adds a second specular lobe on top of base material",
};
