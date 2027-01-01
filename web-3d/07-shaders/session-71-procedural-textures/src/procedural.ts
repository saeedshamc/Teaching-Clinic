/** Procedural textures generated in shaders. */

/** Procedural texture types. */
export const PROCEDURAL_TEXTURES = {
  checkerboard: {
    name: "Checkerboard",
    formula: "step(0.5, fract(vUv.x * scale) + fract(vUv.y * scale))",
    use: "Testing, grid patterns",
  },
  stripes: {
    name: "Stripes",
    formula: "step(0.5, fract(vUv.x * frequency))",
    use: "Simple patterns, warnings",
  },
  gradient: {
    name: "Gradient",
    formula: "mix(color1, color2, vUv.x)",
    use: "Backgrounds, transitions",
  },
  noise: {
    name: "Noise",
    formula: "fbm(vUv * scale)",
    use: "Organic textures, terrain",
  },
  voronoi: {
    name: "Voronoi",
    formula: "cellular(vUv * scale)",
    use: "Cells, cracks, scales",
  },
  marble: {
    name: "Marble",
    formula: "sin(vUv.x * frequency + fbm(vUv * scale) * amplitude)",
    use: "Stone, fabric",
  },
  wood: {
    name: "Wood",
    formula: "sin(vUv.x * frequency + fbm(vec2(vUv.x * 0.1, vUv.y)) * amplitude)",
    use: "Wood grain",
  },
  bricks: {
    name: "Bricks",
    formula: "brickPattern(vUv, brickSize, mortarSize)",
    use: "Wall textures",
  },
};

/** GLSL functions for procedural textures. */
export const GLSL_PROCEDURAL = {
  checkerboard: `
float checkerboard(vec2 uv, float scale) {
  vec2 grid = fract(uv * scale);
  float check = step(0.5, grid.x + grid.y);
  return check;
}
`,
  stripes: `
float stripes(vec2 uv, float frequency, float angle) {
  vec2 dir = vec2(cos(angle), sin(angle));
  float d = dot(uv, dir);
  return step(0.5, fract(d * frequency));
}
`,
  gradient: `
vec3 gradient(vec2 uv, vec3 color1, vec3 color2, vec3 color3) {
  float t = uv.x;
  if (t < 0.5) {
    return mix(color1, color2, t * 2.0);
  } else {
    return mix(color2, color3, (t - 0.5) * 2.0);
  }
}
`,
  marble: `
float marble(vec2 uv, float frequency, float amplitude) {
  float n = fbm(uv * 5.0);
  return sin(uv.x * frequency + n * amplitude);
}
`,
  wood: `
float wood(vec2 uv, float frequency, float amplitude) {
  float n = fbm(vec2(uv.x * 0.1, uv.y * 5.0));
  return sin(uv.x * frequency + n * amplitude);
}
`,
  bricks: `
float bricks(vec2 uv, vec2 brickSize, float mortarSize) {
  vec2 brick = fract(uv / brickSize);
  vec2 mortar = step(brick, vec2(mortarSize));
  return 1.0 - max(mortar.x, mortar.y);
}
`,
};

/** JS reference implementations for testing. */
export function checkerboardJS(u: number, v: number, scale: number): number {
  const gu = (u * scale) % 1;
  const gv = (v * scale) % 1;
  return (gu + gv) >= 0.5 ? 1 : 0;
}

export function stripesJS(u: number, v: number, frequency: number, angle: number): number {
  const d = u * Math.cos(angle) + v * Math.sin(angle);
  return (d * frequency) % 1 >= 0.5 ? 1 : 0;
}

export function gradientJS(u: number, v: number, c1: number[], c2: number[], c3: number[]): number[] {
  const t = u;
  if (t < 0.5) {
    return c1.map((c, i) => c + (c2[i] - c) * t * 2);
  } else {
    return c2.map((c, i) => c + (c3[i] - c) * (t - 0.5) * 2);
  }
}

/** Texture generation parameters. */
export interface ProceduralTextureParams {
  type: keyof typeof PROCEDURAL_TEXTURES;
  scale: number;
  frequency?: number;
  colors?: [number[], number[], number[]];
  seed?: number;
}

/** Generate procedural texture shader chunk. */
export function generateProceduralShader(params: ProceduralTextureParams): string {
  const { type, scale, frequency = 10, colors = [[1,0,0],[0,1,0],[0,0,1]] } = params;

  switch (type) {
    case "checkerboard":
      return GLSL_PROCEDURAL.checkerboard + `
        float pattern = checkerboard(vUv, ${scale.toFixed(1)});
        vec3 color = mix(vec3(0.0), vec3(1.0), pattern);
      `;
    case "stripes":
      return GLSL_PROCEDURAL.stripes + `
        float pattern = stripes(vUv, ${frequency.toFixed(1)}, 0.0);
        vec3 color = mix(vec3(0.0), vec3(1.0), pattern);
      `;
    case "gradient":
      return GLSL_PROCEDURAL.gradient + `
        vec3 color = gradient(vUv, vec3(${colors[0].join(",")}), vec3(${colors[1].join(",")}), vec3(${colors[2].join(",")}));
      `;
    case "marble":
      return GLSL_PROCEDURAL.marble + `
        float pattern = marble(vUv, ${frequency.toFixed(1)}, 2.0);
        vec3 color = vec3(0.5 + 0.5 * pattern);
      `;
    case "wood":
      return GLSL_PROCEDURAL.wood + `
        float pattern = wood(vUv, ${frequency.toFixed(1)}, 3.0);
        vec3 color = vec3(0.6, 0.4, 0.2) * (0.8 + 0.2 * pattern);
      `;
    default:
      return "// Unsupported texture type";
  }
}
