import { describe, it, expect } from "vitest";
import { checkShaderConsistency, DATA_FLOW, UNIFORM_VALUE_TYPES } from "./data_flow";

describe("checkShaderConsistency", () => {
  it("passes matching varyings", () => {
    const vertex = `
      varying vec3 vNormal;
      varying vec2 vUv;
      void main() { gl_Position = vec4(0.0); }
    `;
    const fragment = `
      varying vec3 vNormal;
      varying vec2 vUv;
      void main() { gl_FragColor = vec4(1.0); }
    `;
    const result = checkShaderConsistency(vertex, fragment);
    expect(result.valid).toBe(true);
  });

  it("flags missing fragment varying", () => {
    const vertex = `varying vec3 vNormal; void main() {}`;
    const fragment = `void main() {}`;
    const result = checkShaderConsistency(vertex, fragment);
    expect(result.valid).toBe(false);
    expect(result.issues.some(i => i.includes("vNormal"))).toBe(true);
  });

  it("flags extra fragment varying", () => {
    const vertex = `void main() {}`;
    const fragment = `varying vec3 vColor; void main() {}`;
    const result = checkShaderConsistency(vertex, fragment);
    expect(result.valid).toBe(false);
    expect(result.issues.some(i => i.includes("vColor"))).toBe(true);
  });
});

describe("DATA_FLOW", () => {
  it("has attributes info", () => {
    expect(DATA_FLOW.attributes.description.toLowerCase()).toContain("per-vertex");
    expect(DATA_FLOW.attributes.examples).toContain("position");
  });

  it("has uniforms info", () => {
    expect(DATA_FLOW.uniforms.description.toLowerCase()).toContain("draw call");
    expect(DATA_FLOW.uniforms.examples).toContain("time");
  });

  it("has varyings info", () => {
    expect(DATA_FLOW.varyings.description.toLowerCase()).toContain("interpolated");
    expect(DATA_FLOW.varyings.examples).toContain("vNormal");
  });
});

describe("UNIFORM_VALUE_TYPES", () => {
  it("has common types", () => {
    expect(UNIFORM_VALUE_TYPES.number.glsl).toBe("float");
    expect(UNIFORM_VALUE_TYPES.vector3.glsl).toBe("vec3");
    expect(UNIFORM_VALUE_TYPES.texture.glsl).toBe("sampler2D");
  });

  it("has matrix types", () => {
    expect(UNIFORM_VALUE_TYPES.matrix4.glsl).toBe("mat4");
  });
});
