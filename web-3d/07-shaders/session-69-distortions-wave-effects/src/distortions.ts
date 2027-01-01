import * as THREE from "three";

/** Vertex distortions and wave effects for shaders. */

/** Wave effect types. */
export const WAVE_TYPES = {
  sine: {
    name: "Sine Wave",
    formula: "sin(position.x * frequency + time * speed) * amplitude",
    use: "Gentle waves, ripples",
  },
  noise: {
    name: "Noise Wave",
    formula: "fbm(position.xz * scale + time) * amplitude",
    use: "Organic waves, terrain",
  },
  radial: {
    name: "Radial Wave",
    formula: "sin(length(position.xz) * frequency - time * speed) * amplitude",
    use: "Ripples from center",
  },
  directional: {
    name: "Directional Wave",
    formula: "sin(dot(position.xz, direction) * frequency + time) * amplitude",
    use: "Waves in specific direction",
  },
};

/** Distortion types. */
export const DISTORTION_TYPES = {
  vertex: {
    name: "Vertex Displacement",
    location: "begin_vertex (vertex shader)",
    example: "transformed.y += sin(position.x * 10.0) * 0.1",
  },
  normal: {
    name: "Normal Distortion",
    location: "beginnormal_vertex (vertex shader)",
    example: "objectNormal = normalize(objectNormal + vec3(noise, 0.0, 0.0))",
  },
  uv: {
    name: "UV Distortion",
    location: "map_fragment (fragment shader)",
    example: "vec2 distortedUv = vUv + vec2(sin(vUv.y * 10.0), 0.0) * 0.01",
  },
  color: {
    name: "Color Distortion",
    location: "color_fragment (fragment shader)",
    example: "diffuseColor.rgb += vec3(sin(vUv.x * 20.0) * 0.1)",
  },
};

/** Create wave displacement shader chunk. */
export function createWaveShader(options: {
  type: keyof typeof WAVE_TYPES;
  amplitude: number;
  frequency: number;
  speed: number;
  axis?: "x" | "y" | "z";
}): string {
  const axis = options.axis || "y";
  const time = "uTime";

  switch (options.type) {
    case "sine":
      return `
        uniform float uTime;
        transformed.${axis} += sin(position.x * ${options.frequency.toFixed(2)} + ${time} * ${options.speed.toFixed(2)}) * ${options.amplitude.toFixed(3)};
      `;
    case "radial":
      return `
        uniform float uTime;
        float dist = length(position.xz);
        transformed.${axis} += sin(dist * ${options.frequency.toFixed(2)} - ${time} * ${options.speed.toFixed(2)}) * ${options.amplitude.toFixed(3)};
      `;
    case "directional":
      return `
        uniform float uTime;
        vec2 dir = normalize(vec2(1.0, 0.5));
        float d = dot(position.xz, dir);
        transformed.${axis} += sin(d * ${options.frequency.toFixed(2)} + ${time}) * ${options.amplitude.toFixed(3)};
      `;
    case "noise":
      return `
        uniform float uTime;
        // Requires noise functions (see session 67)
        transformed.${axis} += fbm(position.xz * ${options.frequency.toFixed(2)} + ${time} * ${options.speed.toFixed(2)}) * ${options.amplitude.toFixed(3)};
      `;
    default:
      return "";
  }
}

/** Create ripple effect shader chunk. */
export function createRippleShader(options: {
  center: [number, number, number];
  speed: number;
  frequency: number;
  amplitude: number;
}): string {
  const [cx, cy, cz] = options.center;
  return `
    uniform float uTime;
    vec3 center = vec3(${cx.toFixed(2)}, ${cy.toFixed(2)}, ${cz.toFixed(2)});
    float dist = distance(position, center);
    float ripple = sin(dist * ${options.frequency.toFixed(2)} - uTime * ${options.speed.toFixed(2)});
    transformed.y += ripple * ${options.amplitude.toFixed(3)} * exp(-dist * 0.5);
  `;
}

/** Create flag/wave effect for planes. */
export function createFlagWave(options: {
  amplitude: number;
  frequency: number;
  speed: number;
  segments?: number;
}): {
  vertexShader: string;
  geometrySegments: number;
} {
  return {
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        // Wave increases toward free edge
        float edge = uv.x; // 0 at pole, 1 at free edge
        pos.z += sin(uv.x * ${options.frequency.toFixed(1)} * 3.14159 + uTime * ${options.speed.toFixed(2)}) * ${options.amplitude.toFixed(3)} * edge;
        pos.y += sin(uv.x * ${options.frequency.toFixed(1)} * 1.5 * 3.14159 + uTime * ${options.speed.toFixed(2)} * 0.7) * ${options.amplitude.toFixed(3)} * 0.3 * edge;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    geometrySegments: options.segments || 50,
  };
}

/** Effect complexity levels. */
export const EFFECT_COMPLEXITY = {
  simple: { octaves: 1, steps: 1, cost: "Low" },
  medium: { octaves: 3, steps: 2, cost: "Medium" },
  complex: { octaves: 5, steps: 4, cost: "High" },
};
