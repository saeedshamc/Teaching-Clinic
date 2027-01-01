import * as THREE from "three";

/** Data flow in shaders: attributes → vertex → varyings → fragment → uniforms. */

/** Data flow stages. */
export const DATA_FLOW = {
  attributes: {
    description: "Per-vertex data from geometry",
    scope: "vertex shader only",
    examples: ["position", "normal", "uv", "color", "custom attributes"],
    updateFrequency: "static (per geometry)",
  },
  uniforms: {
    description: "Global constants for entire draw call",
    scope: "both vertex and fragment",
    examples: ["modelViewMatrix", "projectionMatrix", "time", "color"],
    updateFrequency: "per frame or per draw call",
  },
  varyings: {
    description: "Interpolated data from vertex to fragment",
    scope: "vertex outputs, fragment inputs",
    examples: ["vNormal", "vUv", "vPosition", "vColor"],
    updateFrequency: "interpolated per pixel",
  },
  globals: {
    description: "Built-in shader variables",
    scope: "both shaders",
    examples: ["gl_Position", "gl_FragColor", "gl_FragCoord"],
    updateFrequency: "system managed",
  },
};

/** Create custom attribute for BufferGeometry. */
export function addCustomAttribute(
  geometry: THREE.BufferGeometry,
  name: string,
  values: number[],
  itemSize: number = 3
): void {
  const attr = new THREE.BufferAttribute(new Float32Array(values), itemSize);
  geometry.setAttribute(name, attr);
}

/** Create instanced attribute for InstancedMesh. */
export function addInstancedAttribute(
  mesh: THREE.InstancedMesh,
  name: string,
  values: number[],
  itemSize: number = 3
): void {
  const attr = new THREE.InstancedBufferAttribute(new Float32Array(values), itemSize);
  mesh.geometry.setAttribute(name, attr);
}

/** Uniform value types. */
export const UNIFORM_VALUE_TYPES = {
  number: { glsl: "float", example: 1.0 },
  boolean: { glsl: "bool", example: true },
  vector2: { glsl: "vec2", example: new THREE.Vector2(1, 2) },
  vector3: { glsl: "vec3", example: new THREE.Vector3(1, 2, 3) },
  vector4: { glsl: "vec4", example: new THREE.Vector4(1, 2, 3, 4) },
  color: { glsl: "vec3", example: new THREE.Color(1, 0, 0) },
  matrix3: { glsl: "mat3", example: new THREE.Matrix3() },
  matrix4: { glsl: "mat4", example: new THREE.Matrix4() },
  texture: { glsl: "sampler2D", example: new THREE.Texture() },
};

/** Check shader data consistency between vertex and fragment. */
export function checkShaderConsistency(vertexShader: string, fragmentShader: string): {
  valid: boolean;
  issues: string[];
} {
  const issues: string[] = [];

  // Extract varying declarations
  const vertexVaryings = extractVaryings(vertexShader, "out");
  const fragmentVaryings = extractVaryings(fragmentShader, "in");

  // Check that all vertex outputs have fragment inputs
  for (const v of vertexVaryings) {
    if (!fragmentVaryings.includes(v)) {
      issues.push(`Vertex varying '${v}' not declared in fragment shader`);
    }
  }

  // Check that all fragment inputs have vertex outputs
  for (const v of fragmentVaryings) {
    if (!vertexVaryings.includes(v)) {
      issues.push(`Fragment varying '${v}' not declared in vertex shader`);
    }
  }

  // Check uniform consistency (informational)
  const vertexUniforms = extractUniforms(vertexShader);
  const fragmentUniforms = extractUniforms(fragmentShader);
  const sharedUniforms = vertexUniforms.filter(u => fragmentUniforms.includes(u));

  return {
    valid: issues.length === 0,
    issues,
  };
}

function extractVaryings(shader: string, keyword: string): string[] {
  // Accept both GLSL ES 1.0 (varying) and ES 3.0 (out/in) syntax
  const regex = new RegExp(`(?:varying|${keyword})\\s+\\w+\\s+(\\w+)\\s*;`, "g");
  const matches: string[] = [];
  let match;
  while ((match = regex.exec(shader)) !== null) {
    matches.push(match[1]);
  }
  return matches;
}

function extractUniforms(shader: string): string[] {
  const regex = /uniform\s+\w+\s+(\w+)\s*;/g;
  const matches: string[] = [];
  let match;
  while ((match = regex.exec(shader)) !== null) {
    matches.push(match[1]);
  }
  return matches;
}

/** Data flow diagram for documentation. */
export const DATA_FLOW_DIAGRAM = `
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Attributes    │     │    Uniforms     │     │    Varyings     │
│ (per-vertex)    │     │ (per-draw-call) │     │ (interpolated)  │
├─────────────────┤     ├─────────────────┤     ├─────────────────┤
│ position        │     │ modelViewMatrix │     │ vNormal         │
│ normal          │     │ projectionMatrix│    │ vUv             │
│ uv              │     │ time            │     │ vPosition       │
│ color           │     │ color           │     │ vColor          │
│ aCustom         │     │ map             │     │                 │
└────────┬────────┘     └────────┬────────┘     └────────┬────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────────────────────────────────────────────────────┐
│                        VERTEX SHADER                             │
│  gl_Position = projectionMatrix * modelViewMatrix * position     │
│  vNormal = normalMatrix * normal                                 │
│  vUv = uv                                                        │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼ (rasterization interpolates)
┌─────────────────────────────────────────────────────────────────┐
│                       FRAGMENT SHADER                            │
│  vec4 tex = texture2D(map, vUv)                                  │
│  float diff = max(dot(vNormal, lightDir), 0.0)                   │
│  gl_FragColor = tex * diff                                       │
└─────────────────────────────────────────────────────────────────┘
`;
