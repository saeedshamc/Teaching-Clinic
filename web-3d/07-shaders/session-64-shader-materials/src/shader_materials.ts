import * as THREE from "three";

/** ShaderMaterial vs RawShaderMaterial comparison. */
export const MATERIAL_COMPARISON = {
  ShaderMaterial: {
    prefix: "Three.js adds built-in uniforms/attributes",
    includes: ["position", "normal", "uv", "modelViewMatrix", "projectionMatrix"],
    defines: ["USE_UV", "USE_MAP"],
    useCase: "Most custom shaders — Three.js handles boilerplate",
  },
  RawShaderMaterial: {
    prefix: "No automatic prefixes — full control",
    includes: [],
    defines: [],
    useCase: "When you need exact shader control or non-standard attributes",
  },
};

/** Create a ShaderMaterial with common setup. */
export function createShaderMaterial(options: {
  vertexShader: string;
  fragmentShader: string;
  uniforms?: Record<string, THREE.IUniform>;
  transparent?: boolean;
  side?: THREE.Side;
}): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: options.vertexShader,
    fragmentShader: options.fragmentShader,
    uniforms: options.uniforms || {},
    transparent: options.transparent ?? false,
    side: options.side ?? THREE.FrontSide,
  });
}

/** Create a RawShaderMaterial — no Three.js prefixes. */
export function createRawShaderMaterial(options: {
  vertexShader: string;
  fragmentShader: string;
  uniforms?: Record<string, THREE.IUniform>;
  attributes?: Record<string, THREE.IAttribute>;
}): THREE.RawShaderMaterial {
  return new THREE.RawShaderMaterial({
    vertexShader: options.vertexShader,
    fragmentShader: options.fragmentShader,
    uniforms: options.uniforms || {},
    attributes: options.attributes,
  });
}

/** Common vertex shader prefixes added by ShaderMaterial. */
export const SHADER_MATERIAL_PREFIXES = {
  vertex: `
    #define attribute in
    #define varying out
    #define texture2D texture
    precision highp float;
    precision highp int;
    uniform mat4 modelMatrix;
    uniform mat4 modelViewMatrix;
    uniform mat4 projectionMatrix;
    uniform mat4 viewMatrix;
    uniform mat3 normalMatrix;
    uniform vec3 cameraPosition;
    attribute vec3 position;
    attribute vec3 normal;
    attribute vec2 uv;
  `,
  fragment: `
    #define varying in
    #define texture2D texture
    precision highp float;
    precision highp int;
  `,
};

/** Check if shader needs RawShaderMaterial. */
export function needsRawShaderMaterial(shaderCode: string): {
  needsRaw: boolean;
  reasons: string[];
} {
  const reasons: string[] = [];

  // Custom attributes not in standard set
  if (/attribute\s+\w+\s+a\w+/.test(shaderCode) || /\bin\s+\w+\s+a\w+/.test(shaderCode)) {
    reasons.push("Uses custom attributes — RawShaderMaterial gives more control");
  }

  // No Three.js matrices needed
  if (!shaderCode.includes("modelViewMatrix") && !shaderCode.includes("projectionMatrix")) {
    reasons.push("Doesn't use Three.js matrices — RawShaderMaterial may be simpler");
  }

  // Full GLSL ES 3.0 features
  if (shaderCode.includes("#version 300 es")) {
    reasons.push("Uses GLSL ES 3.0 — RawShaderMaterial supports it better");
  }

  return {
    needsRaw: reasons.length > 0,
    reasons,
  };
}

/** Uniform types supported by Three.js. */
export const UNIFORM_TYPES = {
  float: { glsl: "float", example: "uniform float time" },
  vec2: { glsl: "vec2", example: "uniform vec2 resolution" },
  vec3: { glsl: "vec3", example: "uniform vec3 color" },
  vec4: { glsl: "vec4", example: "uniform vec4 color" },
  mat4: { glsl: "mat4", example: "uniform mat4 modelViewMatrix" },
  sampler2D: { glsl: "sampler2D", example: "uniform sampler2D map" },
} as const;
