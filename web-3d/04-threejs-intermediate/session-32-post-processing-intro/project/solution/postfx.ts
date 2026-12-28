import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";

/** Post-processing pipeline setup. */

export interface PostProcessingConfig {
  width: number;
  height: number;
  pixelRatio?: number;
}

/** Create a basic post-processing pipeline. */
export function createPostPipeline(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.Camera,
  config: PostProcessingConfig
): {
  composer: EffectComposer;
  renderPass: RenderPass;
  outputPass: OutputPass;
  addPass: (pass: any) => void;
  removePass: (pass: any) => void;
  setSize: (w: number, h: number) => void;
  render: () => void;
} {
  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(config.pixelRatio ?? renderer.getPixelRatio());
  composer.setSize(config.width, config.height);

  const renderPass = new RenderPass(scene, camera);
  const outputPass = new OutputPass();

  composer.addPass(renderPass);
  composer.addPass(outputPass);

  return {
    composer,
    renderPass,
    outputPass,
    addPass: (pass) => composer.addPass(pass),
    removePass: (pass) => composer.removePass(pass),
    setSize: (w, h) => composer.setSize(w, h),
    render: () => composer.render(),
  };
}

/** Custom shader pass factory. */
export function createShaderPass(
  shader: {
    uniforms: Record<string, THREE.IUniform>;
    vertexShader: string;
    fragmentShader: string;
  },
  uniforms?: Record<string, THREE.IUniform>
): ShaderPass {
  const pass = new ShaderPass(shader);
  if (uniforms) {
    Object.assign(pass.uniforms, uniforms);
  }
  return pass;
}

/** Simple grayscale shader for testing. */
export const GrayscaleShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    amount: { value: 1.0 },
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
    uniform float amount;
    varying vec2 vUv;
    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      float gray = dot(color.rgb, vec3(0.299, 0.587, 0.114));
      gl_FragColor = vec4(mix(color.rgb, vec3(gray), amount), color.a);
    }
  `,
};

/** Vignette shader. */
export const VignetteShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    offset: { value: 1.0 },
    darkness: { value: 1.0 },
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
    uniform float offset;
    uniform float darkness;
    varying vec2 vUv;
    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      float dist = distance(vUv, vec2(0.5));
      color.rgb *= smoothstep(offset, offset - darkness, dist);
      gl_FragColor = color;
    }
  `,
};

/** Chromatic aberration shader. */
export const ChromaticAberrationShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    amount: { value: 0.005 },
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
    uniform float amount;
    varying vec2 vUv;
    void main() {
      vec2 dir = vUv - 0.5;
      float dist = length(dir);
      vec2 offset = dir * dist * amount;

      vec4 r = texture2D(tDiffuse, vUv + offset);
      vec4 g = texture2D(tDiffuse, vUv);
      vec4 b = texture2D(tDiffuse, vUv - offset);
      gl_FragColor = vec4(r.r, g.g, b.b, g.a);
    }
  `,
};

/** Pixelate shader. */
export const PixelateShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    pixelSize: { value: 4.0 },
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
    uniform float pixelSize;
    varying vec2 vUv;
    void main() {
      vec2 grid = vec2(pixelSize) / vec2(textureSize(tDiffuse, 0));
      vec2 uv = (floor(vUv / grid) + 0.5) * grid;
      gl_FragColor = texture2D(tDiffuse, uv);
    }
  `,
};
