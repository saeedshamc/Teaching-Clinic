/** GLSL fundamentals — shader structure and types. */

/** GLSL scalar and vector types. */
export const GLSL_TYPES = {
  scalars: ["float", "int", "bool"],
  vectors: ["vec2", "vec3", "vec4", "ivec2", "ivec3", "ivec4", "bvec2", "bvec3", "bvec4"],
  matrices: ["mat2", "mat3", "mat4"],
  samplers: ["sampler2D", "samplerCube", "sampler3D"],
};

/** GLSL built-in functions by category. */
export const GLSL_FUNCTIONS = {
  math: ["sin", "cos", "tan", "asin", "acos", "atan", "pow", "exp", "log", "sqrt", "abs", "sign", "floor", "ceil", "fract", "mod", "min", "max", "clamp", "mix", "step", "smoothstep"],
  vector: ["length", "distance", "dot", "cross", "normalize", "reflect", "refract"],
  matrix: ["matrixCompMult", "inverse", "transpose", "determinant"],
  texture: ["texture2D", "textureCube", "texture2DLod"],
};

/** Vertex shader built-ins (WebGL1/GLSL ES 1.0). */
export const VERTEX_BUILTINS = {
  attributes: ["attribute vec3 position", "attribute vec3 normal", "attribute vec2 uv"],
  uniforms: ["uniform mat4 modelViewMatrix", "uniform mat4 projectionMatrix", "uniform mat3 normalMatrix"],
  varyings: ["varying vec3 vNormal", "varying vec2 vUv", "varying vec3 vPosition"],
};

/** Fragment shader built-ins. */
export const FRAGMENT_BUILTINS = {
  uniforms: ["uniform vec3 color", "uniform sampler2D map", "uniform float time"],
  varyings: ["varying vec3 vNormal", "varying vec2 vUv", "varying vec3 vPosition"],
  outputs: ["gl_FragColor", "gl_FragCoord"],
};

/** Minimal vertex shader template. */
export const MINIMAL_VERTEX = `
void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

/** Minimal fragment shader template. */
export const MINIMAL_FRAGMENT = `
precision mediump float;
void main() {
  gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);
}
`;

/** Validate GLSL code (basic checks). */
export function checkGLSL(code: string, type: "vertex" | "fragment"): {
  valid: boolean;
  issues: string[];
} {
  const issues: string[] = [];

  // Check for main function
  if (!code.includes("void main()")) {
    issues.push("Missing void main()");
  }

  // Check precision for fragment shader
  if (type === "fragment" && !code.includes("precision")) {
    issues.push("Missing precision qualifier (required in fragment shaders)");
  }

  // Check for common errors
  if (code.includes("TODO") || code.includes("FIXME")) {
    issues.push("Contains TODO/FIXME");
  }

  // Check for undefined variables (basic)
  const undeclared = code.match(/\b([a-zA-Z_]\w*)\s*[=;,)]/g);
  // This is a simplified check — real validation needs full parser

  // Check balanced braces
  const open = (code.match(/\{/g) || []).length;
  const close = (code.match(/\}/g) || []).length;
  if (open !== close) {
    issues.push("Unbalanced braces");
  }

  // Check balanced parentheses
  const openP = (code.match(/\(/g) || []).length;
  const closeP = (code.match(/\)/g) || []).length;
  if (openP !== closeP) {
    issues.push("Unbalanced parentheses");
  }

  return {
    valid: issues.length === 0,
    issues,
  };
}

/** Get shader type information. */
export function getShaderInfo(type: "vertex" | "fragment"): {
  purpose: string;
  inputs: string[];
  outputs: string[];
  runsPerVertex: boolean;
} {
  if (type === "vertex") {
    return {
      purpose: "Process vertex positions and attributes",
      inputs: ["attributes", "uniforms"],
      outputs: ["gl_Position", "varyings"],
      runsPerVertex: true,
    };
  }
  return {
    purpose: "Compute final color for each pixel",
    inputs: ["varyings", "uniforms", "textures"],
    outputs: ["gl_FragColor"],
    runsPerVertex: false,
  };
}
