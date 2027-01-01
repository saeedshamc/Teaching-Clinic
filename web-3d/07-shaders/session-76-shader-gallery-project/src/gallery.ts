/** Shader gallery project — collection of shader effects. */

/** Gallery categories. */
export const GALLERY_CATEGORIES = {
  basics: {
    name: "Basics",
    effects: ["gradient", "checkerboard", "stripes"],
    difficulty: "Easy",
  },
  noise: {
    name: "Noise & Procedural",
    effects: ["valueNoise", "fbm", "simplex", "voronoi"],
    difficulty: "Medium",
  },
  lighting: {
    name: "Lighting Effects",
    effects: ["fresnel", "rim", "diffuse", "specular"],
    difficulty: "Medium",
  },
  distortion: {
    name: "Distortion",
    effects: ["wave", "ripple", "displacement", "uvWarp"],
    difficulty: "Medium",
  },
  advanced: {
    name: "Advanced",
    effects: ["dissolve", "reveal", "raymarch", "gpgpu"],
    difficulty: "Hard",
  },
};

/** Gallery item structure. */
export interface GalleryItem {
  id: string;
  name: string;
  category: keyof typeof GALLERY_CATEGORIES;
  difficulty: "Easy" | "Medium" | "Hard";
  description: string;
  vertexShader?: string;
  fragmentShader?: string;
  uniforms?: Record<string, unknown>;
  preview?: string; // Screenshot or thumbnail
}

/** Example gallery items. */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gradient",
    name: "Color Gradient",
    category: "basics",
    difficulty: "Easy",
    description: "Smooth color gradient across UV space",
    fragmentShader: `
      varying vec2 vUv;
      void main() {
        vec3 color = mix(vec3(1,0,0), vec3(0,0,1), vUv.y);
        gl_FragColor = vec4(color, 1.0);
      }
    `,
  },
  {
    id: "checkerboard",
    name: "Checkerboard",
    category: "basics",
    difficulty: "Easy",
    description: "Classic checkerboard pattern",
    fragmentShader: `
      varying vec2 vUv;
      void main() {
        vec2 grid = fract(vUv * 10.0);
        float check = step(0.5, grid.x + grid.y);
        gl_FragColor = vec4(vec3(check), 1.0);
      }
    `,
  },
  {
    id: "fbm-noise",
    name: "FBM Noise",
    category: "noise",
    difficulty: "Medium",
    description: "Fractal Brownian motion noise",
    fragmentShader: `
      varying vec2 vUv;
      // Noise functions would go here
      void main() {
        float n = 0.5; // Placeholder for fbm(vUv)
        gl_FragColor = vec4(vec3(n), 1.0);
      }
    `,
  },
  {
    id: "fresnel",
    name: "Fresnel Rim",
    category: "lighting",
    difficulty: "Medium",
    description: "Fresnel rim lighting effect",
    fragmentShader: `
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        float fresnel = pow(1.0 - abs(dot(normalize(vViewPosition), normalize(vNormal))), 3.0);
        gl_FragColor = vec4(vec3(fresnel), 1.0);
      }
    `,
  },
  {
    id: "wave-displacement",
    name: "Wave Displacement",
    category: "distortion",
    difficulty: "Medium",
    description: "Vertex wave displacement",
    vertexShader: `
      uniform float uTime;
      void main() {
        vec3 pos = position;
        pos.y += sin(pos.x * 5.0 + uTime) * 0.2;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
  },
  {
    id: "dissolve",
    name: "Dissolve",
    category: "advanced",
    difficulty: "Hard",
    description: "Noise-based dissolve effect",
    fragmentShader: `
      varying vec2 vUv;
      uniform float uProgress;
      void main() {
        float noise = 0.5; // Placeholder for noise texture
        if (noise < uProgress) discard;
        gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);
      }
    `,
  },
];

/** Gallery filter functions. */
export function filterByCategory(items: GalleryItem[], category: keyof typeof GALLERY_CATEGORIES): GalleryItem[] {
  return items.filter(item => item.category === category);
}

export function filterByDifficulty(items: GalleryItem[], difficulty: GalleryItem["difficulty"]): GalleryItem[] {
  return items.filter(item => item.difficulty === difficulty);
}

export function searchItems(items: GalleryItem[], query: string): GalleryItem[] {
  const lower = query.toLowerCase();
  return items.filter(item =>
    item.name.toLowerCase().includes(lower) ||
    item.description.toLowerCase().includes(lower)
  );
}

/** Gallery statistics. */
export function getGalleryStats(items: GalleryItem[]) {
  const categories = Object.keys(GALLERY_CATEGORIES);
  const stats = {
    total: items.length,
    byCategory: {} as Record<string, number>,
    byDifficulty: {} as Record<string, number>,
  };

  for (const cat of categories) {
    stats.byCategory[cat] = items.filter(i => i.category === cat).length;
  }

  for (const diff of ["Easy", "Medium", "Hard"] as const) {
    stats.byDifficulty[diff] = items.filter(i => i.difficulty === diff).length;
  }

  return stats;
}
