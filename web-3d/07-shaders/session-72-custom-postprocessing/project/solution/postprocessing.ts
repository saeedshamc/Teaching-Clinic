import * as THREE from "three";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";

/** Custom post-processing shader types. */
export const POSTPROCESSING_SHADERS = {
  grayscale: {
    name: "Grayscale",
    uniforms: {
      tDiffuse: { value: null },
      intensity: { value: 1.0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform float intensity;
      varying vec2 vUv;
      void main() {
        vec4 color = texture2D(tDiffuse, vUv);
        float gray = dot(color.rgb, vec3(0.299, 0.587, 0.114));
        color.rgb = mix(color.rgb, vec3(gray), intensity);
        gl_FragColor = color;
      }
    `,
  },
  blur: {
    name: "Gaussian Blur",
    uniforms: {
      tDiffuse: { value: null },
      resolution: { value: new THREE.Vector2(1, 1) },
      direction: { value: new THREE.Vector2(1, 0) },
      radius: { value: 1.0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform vec2 resolution;
      uniform vec2 direction;
      uniform float radius;
      varying vec2 vUv;

      void main() {
        vec2 texelSize = 1.0 / resolution;
        vec4 color = vec4(0.0);
        float total = 0.0;

        for (float i = -radius; i <= radius; i++) {
          vec2 offset = direction * texelSize * i;
          float weight = 1.0 - abs(i) / (radius + 1.0);
          color += texture2D(tDiffuse, vUv + offset) * weight;
          total += weight;
        }

        gl_FragColor = color / total;
      }
    `,
  },
  chromaticAberration: {
    name: "Chromatic Aberration",
    uniforms: {
      tDiffuse: { value: null },
      offset: { value: new THREE.Vector2(0.001, 0.001) },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform vec2 offset;
      varying vec2 vUv;
      void main() {
        vec4 r = texture2D(tDiffuse, vUv + offset);
        vec4 g = texture2D(tDiffuse, vUv);
        vec4 b = texture2D(tDiffuse, vUv - offset);
        gl_FragColor = vec4(r.r, g.g, b.b, 1.0);
      }
    `,
  },
  pixelate: {
    name: "Pixelate",
    uniforms: {
      tDiffuse: { value: null },
      pixelSize: { value: 4.0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform float pixelSize;
      varying vec2 vUv;
      void main() {
        vec2 grid = floor(vUv * pixelSize) / pixelSize;
        vec2 center = grid + 0.5 / pixelSize;
        gl_FragColor = texture2D(tDiffuse, center);
      }
    `,
  },
  vignette: {
    name: "Vignette",
    uniforms: {
      tDiffuse: { value: null },
      intensity: { value: 0.5 },
      radius: { value: 0.75 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform float intensity;
      uniform float radius;
      varying vec2 vUv;
      void main() {
        vec4 color = texture2D(tDiffuse, vUv);
        vec2 uv = vUv - 0.5;
        float dist = length(uv);
        float vignette = smoothstep(radius, radius + intensity, dist);
        color.rgb *= 1.0 - vignette;
        gl_FragColor = color;
      }
    `,
  },
};

/** Create custom shader pass. */
export function createShaderPass(shaderKey: keyof typeof POSTPROCESSING_SHADERS): ShaderPass {
  const shader = POSTPROCESSING_SHADERS[shaderKey];
  return new ShaderPass({
    uniforms: THREE.UniformsUtils.clone(shader.uniforms),
    vertexShader: shader.vertexShader,
    fragmentShader: shader.fragmentShader,
  });
}

/** Create effect composer with custom passes. */
export function createComposer(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.Camera,
  passes: (keyof typeof POSTPROCESSING_SHADERS)[]
): EffectComposer {
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));

  for (const passKey of passes) {
    composer.addPass(createShaderPass(passKey));
  }

  return composer;
}

/** Get available shader names. */
export function getShaderNames(): string[] {
  return Object.keys(POSTPROCESSING_SHADERS);
}

/** Get shader info. */
export function getShaderInfo(shaderKey: keyof typeof POSTPROCESSING_SHADERS) {
  return POSTPROCESSING_SHADERS[shaderKey];
}
