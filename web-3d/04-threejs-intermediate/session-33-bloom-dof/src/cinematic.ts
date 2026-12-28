import * as THREE from "three";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";

/** Depth of field simulation — separable blur using depth texture. */
export function createDOFShader(maxBlur = 0.01): {
  uniforms: Record<string, THREE.IUniform>;
  vertexShader: string;
  fragmentShader: string;
} {
  return {
    uniforms: {
      tDiffuse: { value: null },
      tDepth: { value: null },
      focusDistance: { value: 10.0 },
      maxBlur: { value: maxBlur },
      resolution: { value: new THREE.Vector2(1920, 1080) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse;
      uniform sampler2D tDepth;
      uniform float focusDistance;
      uniform float maxBlur;
      uniform vec2 resolution;
      varying vec2 vUv;

      float linearizeDepth(float d) {
        float near = 0.1;
        float far = 100.0;
        return (2.0 * near) / (far + near - d * (far - near));
      }

      void main() {
        float depth = linearizeDepth(texture2D(tDepth, vUv).x);
        float coc = clamp(abs(depth - focusDistance) / focusDistance * maxBlur * 20.0, 0.0, 1.0);

        vec4 color = texture2D(tDiffuse, vUv);
        vec2 px = 1.0 / resolution;

        // 9-tap blur scaled by circle of confusion
        float total = 0.0;
        vec3 sum = vec3(0.0);
        for (int i = -4; i <= 4; i++) {
          float w = 1.0 - abs(float(i)) / 5.0;
          vec2 offset = vec2(float(i) * coc * 0.01, 0.0);
          vec4 c = texture2D(tDiffuse, vUv + offset * px);
          sum += c.rgb * w;
          total += w;
        }
        for (int i = -4; i <= 4; i++) {
          float w = 1.0 - abs(float(i)) / 5.0;
          vec2 offset = vec2(0.0, float(i) * coc * 0.01);
          vec4 c = texture2D(tDiffuse, vUv + offset * px);
          sum += c.rgb * w;
          total += w;
        }

        vec3 blurred = sum / total;
        gl_FragColor = vec4(mix(color.rgb, blurred, coc), color.a);
      }
    `,
  };
}

/** Bloom intensity analyzer — estimates bloom contribution. */
export function estimateBloomContribution(
  brightPixels: number,
  totalPixels: number,
  threshold = 0.8
): { ratio: number; suggestion: "none" | "subtle" | "strong" | "too-much" } {
  const ratio = brightPixels / totalPixels;
  if (ratio < 0.01) return { ratio, suggestion: "none" };
  if (ratio < 0.05) return { ratio, suggestion: "subtle" };
  if (ratio < 0.15) return { ratio, suggestion: "strong" };
  return { ratio, suggestion: "too-much" };
}

/** Cinematic color grading presets. */
export const CinematicGrading = {
  tealOrange: {
    name: "Teal & Orange",
    shadows: new THREE.Color(0x0a1a2a),
    highlights: new THREE.Color(0xff6b35),
    saturation: 1.15,
    contrast: 1.1,
  },
  filmNoir: {
    name: "Film Noir",
    shadows: new THREE.Color(0x111111),
    highlights: new THREE.Color(0xcccccc),
    saturation: 0.0,
    contrast: 1.3,
  },
  cyberpunk: {
    name: "Cyberpunk",
    shadows: new THREE.Color(0x0d0221),
    highlights: new THREE.Color(0x00f0ff),
    saturation: 1.4,
    contrast: 1.2,
  },
  warmCinema: {
    name: "Warm Cinema",
    shadows: new THREE.Color(0x2a1a0a),
    highlights: new THREE.Color(0xffd700),
    saturation: 1.05,
    contrast: 1.05,
  },
  coolDramatic: {
    name: "Cool Dramatic",
    shadows: new THREE.Color(0x0a0a2a),
    highlights: new THREE.Color(0x88ccff),
    saturation: 0.9,
    contrast: 1.2,
  },
};

export function applyGradingPreset(
  gradingPass: ShaderPass,
  preset: keyof typeof CinematicGrading
): void {
  const p = CinematicGrading[preset];
  gradingPass.uniforms.shadowColor.value = p.shadows;
  gradingPass.uniforms.highlightColor.value = p.highlights;
  gradingPass.uniforms.saturation.value = p.saturation;
  gradingPass.uniforms.contrast.value = p.contrast;
}

/** Film grain shader. */
export function createFilmGrainShader(intensity = 0.05): {
  uniforms: Record<string, THREE.IUniform>;
  vertexShader: string;
  fragmentShader: string;
} {
  return {
    uniforms: {
      tDiffuse: { value: null },
      time: { value: 0 },
      intensity: { value: intensity },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse;
      uniform float time;
      uniform float intensity;
      varying vec2 vUv;

      float random(vec2 st) {
        return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
      }

      void main() {
        vec4 color = texture2D(tDiffuse, vUv);
        float grain = random(vUv * time);
        color.rgb += (grain - 0.5) * intensity;
        gl_FragColor = color;
      }
    `,
  };
}
