import * as THREE from "three";

/** PBR material presets with realistic parameter combinations. */

export interface PBRParams {
  color: number;
  metalness: number;
  roughness: number;
  clearcoat?: number;
  clearcoatRoughness?: number;
  sheen?: number;
  sheenRoughness?: number;
  sheenColor?: number;
  transmission?: number;
  thickness?: number;
  ior?: number;
  envMapIntensity?: number;
}

/** Create a MeshPhysicalMaterial with PBR params. */
export function createPBRMaterial(params: PBRParams): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: params.color,
    metalness: params.metalness,
    roughness: params.roughness,
    clearcoat: params.clearcoat ?? 0,
    clearcoatRoughness: params.clearcoatRoughness ?? 0,
    sheen: params.sheen ?? 0,
    sheenRoughness: params.sheenRoughness ?? 1,
    sheenColor: new THREE.Color(params.sheenColor ?? 0xffffff),
    transmission: params.transmission ?? 0,
    thickness: params.thickness ?? 0,
    ior: params.ior ?? 1.5,
    envMapIntensity: params.envMapIntensity ?? 1,
  });
}

/** Material presets for common surfaces. */
export const PBR_PRESETS: Record<string, PBRParams> = {
  plastic: {
    color: 0x3366cc, metalness: 0.0, roughness: 0.4,
  },
  metal: {
    color: 0xaaaaaa, metalness: 1.0, roughness: 0.2,
  },
  brushedMetal: {
    color: 0x888888, metalness: 1.0, roughness: 0.5,
  },
  chrome: {
    color: 0xffffff, metalness: 1.0, roughness: 0.05,
  },
  gold: {
    color: 0xffd700, metalness: 1.0, roughness: 0.2,
  },
  copper: {
    color: 0xb87333, metalness: 1.0, roughness: 0.3,
  },
  rubber: {
    color: 0x222222, metalness: 0.0, roughness: 0.9,
  },
  fabric: {
    color: 0x884466, metalness: 0.0, roughness: 0.8, sheen: 0.5, sheenColor: 0xffaacc,
  },
  velvet: {
    color: 0x660033, metalness: 0.0, roughness: 0.9, sheen: 1.0, sheenColor: 0xff66aa,
  },
  glass: {
    color: 0xffffff, metalness: 0.0, roughness: 0.05,
    transmission: 1.0, thickness: 0.5, ior: 1.5,
  },
  carPaint: {
    color: 0xcc0000, metalness: 0.3, roughness: 0.3,
    clearcoat: 1.0, clearcoatRoughness: 0.1,
  },
  ceramic: {
    color: 0xf5f5f5, metalness: 0.0, roughness: 0.15,
    clearcoat: 0.5, clearcoatRoughness: 0.2,
  },
  wood: {
    color: 0x8b6914, metalness: 0.0, roughness: 0.7,
  },
  stone: {
    color: 0x777777, metalness: 0.0, roughness: 0.8,
  },
};

/** Get PBR params by preset name. */
export function getPreset(name: keyof typeof PBR_PRESETS): PBRParams {
  return PBR_PRESETS[name];
}

/** Compare two materials for a test panel. */
export function createComparisonPanel(
  scene: THREE.Scene,
  presetNames: (keyof typeof PBR_PRESETS)[]
): THREE.Group {
  const group = new THREE.Group();
  const spacing = 2.5;

  presetNames.forEach((name, i) => {
    const mat = createPBRMaterial(PBR_PRESETS[name]);
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.8, 32, 32), mat);
    mesh.position.set((i - (presetNames.length - 1) / 2) * spacing, 1, 0);
    mesh.castShadow = true;
    mesh.userData.preset = name;
    group.add(mesh);
  });

  scene.add(group);
  return group;
}

/** PBR parameter guide for docs. */
export const PBR_GUIDE = {
  metalness: {
    range: [0, 1],
    description: "0 = dielectric (plastic, wood), 1 = metal (gold, chrome)",
    tip: "Metals have no diffuse color — color comes from specular reflections",
  },
  roughness: {
    range: [0, 1],
    description: "0 = mirror smooth, 1 = fully rough",
    tip: "Most surfaces are 0.3-0.8. Mirror-like surfaces look fake",
  },
  clearcoat: {
    range: [0, 1],
    description: "Additional glossy layer on top (car paint, varnish)",
    tip: "Use for coated surfaces — adds second specular lobe",
  },
  sheen: {
    range: [0, 1],
    description: "Fuzzy retro-reflective highlight (fabric, velvet)",
    tip: "Best for cloth-like materials",
  },
  transmission: {
    range: [0, 1],
    description: "Light passing through (glass, water)",
    tip: "Needs envMap for good results — expensive",
  },
} as const;
