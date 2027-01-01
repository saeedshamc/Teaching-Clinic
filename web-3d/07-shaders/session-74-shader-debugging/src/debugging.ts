/** Shader debugging techniques and tools. */

/** Common shader debug visualizations. */
export const DEBUG_VISUALIZATIONS = {
  normals: {
    name: "Normal Visualization",
    code: `gl_FragColor = vec4(vNormal * 0.5 + 0.5, 1.0);`,
    purpose: "Check normal direction and interpolation",
  },
  uv: {
    name: "UV Visualization",
    code: `gl_FragColor = vec4(vUv, 0.0, 1.0);`,
    purpose: "Check UV coordinates and tiling",
  },
  position: {
    name: "Position Visualization",
    code: `gl_FragColor = vec4(vPosition * 0.1 + 0.5, 1.0);`,
    purpose: "Check world/local position",
  },
  depth: {
    name: "Depth Visualization",
    code: `gl_FragColor = vec4(vec3(gl_FragCoord.z), 1.0);`,
    purpose: "Check depth buffer values",
  },
  wireframe: {
    name: "Wireframe",
    code: `if (abs(fract(vUv.x * 50.0) - 0.5) < 0.01 || abs(fract(vUv.y * 50.0) - 0.5) < 0.01) { gl_FragColor = vec4(1.0); }`,
    purpose: "Check topology and UV layout",
  },
};

/** Debug shader helpers. */
export const DEBUG_HELPERS = {
  // Visualize varying values
  visualizeVarying: (varyingName: string, type: "vec2" | "vec3" | "float" = "vec3") => {
    switch (type) {
      case "vec2":
        return `gl_FragColor = vec4(${varyingName}, 0.0, 1.0);`;
      case "float":
        return `gl_FragColor = vec4(vec3(${varyingName}), 1.0);`;
      default:
        return `gl_FragColor = vec4(${varyingName} * 0.5 + 0.5, 1.0);`;
    }
  },

  // Check for NaN/Inf
  checkNaN: `
    if (isnan(color.r) || isinf(color.r)) {
      gl_FragColor = vec4(1.0, 0.0, 1.0, 1.0); // Magenta = error
    }
  `,

  // Step-through debugging (binary search)
  stepDebug: (step: number, totalSteps: number) => {
    return `
      // Uncomment progressively to find issue
      // if (${step} > ${totalSteps}) discard;
    `;
  },
};

/** Common shader errors and solutions. */
export const SHADER_ERRORS = {
  blackScreen: {
    causes: [
      "Missing precision qualifier in fragment shader",
      "Wrong varying types between vertex/fragment",
      "Uniform not set or wrong type",
      "Texture not loaded or wrong format",
      "gl_FragColor not set",
    ],
    solutions: [
      "Add 'precision mediump float;' to fragment shader",
      "Check varying declarations match",
      "Verify uniform values in material.uniforms",
      "Check texture loading and format",
      "Ensure gl_FragColor is assigned",
    ],
  },
  flickering: {
    causes: [
      "Precision issues (use highp)",
      "Race condition in uniforms",
      "Z-fighting (depth precision)",
      "Uninitialized variables",
    ],
    solutions: [
      "Use 'precision highp float;'",
      "Update uniforms before render",
      "Adjust near/far planes or use logarithmic depth",
      "Initialize all variables",
    ],
  },
  compilationError: {
    causes: [
      "Syntax error in GLSL",
      "Undefined function or variable",
      "Wrong type casting",
      "Reserved word usage",
    ],
    solutions: [
      "Check browser console for error message",
      "Verify all functions are defined",
      "Check type conversions (float(), int(), etc.)",
      "Rename variables that conflict with GLSL keywords",
    ],
  },
};

/** Shader validation checklist. */
export const VALIDATION_CHECKLIST = [
  { item: "Vertex shader has void main()", critical: true },
  { item: "Fragment shader has void main()", critical: true },
  { item: "Fragment shader has precision qualifier", critical: true },
  { item: "gl_Position assigned in vertex shader", critical: true },
  { item: "gl_FragColor assigned in fragment shader", critical: true },
  { item: "Varyings match between shaders", critical: true },
  { item: "Uniforms declared and set", critical: true },
  { item: "No syntax errors", critical: true },
  { item: "Types match (float vs int vs vec)", critical: true },
  { item: "No unused variables (warning only)", critical: false },
];

/** Debug workflow steps. */
export const DEBUG_WORKFLOW = [
  { step: 1, action: "Check browser console for shader compile errors" },
  { step: 2, action: "Verify shader code syntax (braces, semicolons)" },
  { step: 3, action: "Check varying/uniform consistency" },
  { step: 4, action: "Visualize varyings (normals, UVs, positions)" },
  { step: 5, action: "Simplify shader to isolate issue" },
  { step: 6, action: "Add uniforms step-by-step" },
  { step: 7, action: "Check texture loading and format" },
  { step: 8, action: "Test on different GPU/browser" },
];
