import { describe, it, expect } from "vitest";
import { createShaderMaterial, needsRawShaderMaterial, MATERIAL_COMPARISON, SHADER_MATERIAL_PREFIXES } from "./shader_materials";

describe("createShaderMaterial", () => {
  it("creates ShaderMaterial", () => {
    const mat = createShaderMaterial({
      vertexShader: "void main() { gl_Position = vec4(0.0); }",
      fragmentShader: "precision mediump float; void main() { gl_FragColor = vec4(1.0); }",
    });
    expect(mat).toBeDefined();
    expect(mat.type).toBe("ShaderMaterial");
  });

  it("creates with uniforms", () => {
    const mat = createShaderMaterial({
      vertexShader: "void main() {}",
      fragmentShader: "void main() {}",
      uniforms: { time: { value: 0 } },
    });
    expect(mat.uniforms.time.value).toBe(0);
  });
});

describe("needsRawShaderMaterial", () => {
  it("returns false for standard shader", () => {
    const result = needsRawShaderMaterial(`
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `);
    expect(result.needsRaw).toBe(false);
  });

  it("returns true for custom attributes", () => {
    const result = needsRawShaderMaterial(`
      attribute vec3 aCustom;
      void main() { gl_Position = vec4(aCustom, 1.0); }
    `);
    expect(result.needsRaw).toBe(true);
    expect(result.reasons.some(r => r.includes("custom attributes"))).toBe(true);
  });

  it("returns true for GLSL ES 3.0", () => {
    const result = needsRawShaderMaterial(`
      #version 300 es
      void main() { gl_Position = vec4(0.0); }
    `);
    expect(result.needsRaw).toBe(true);
  });
});

describe("MATERIAL_COMPARISON", () => {
  it("has ShaderMaterial info", () => {
    expect(MATERIAL_COMPARISON.ShaderMaterial.prefix).toContain("built-in");
    expect(MATERIAL_COMPARISON.ShaderMaterial.includes).toContain("position");
  });

  it("has RawShaderMaterial info", () => {
    expect(MATERIAL_COMPARISON.RawShaderMaterial.prefix).toContain("No automatic");
    expect(MATERIAL_COMPARISON.RawShaderMaterial.includes).toHaveLength(0);
  });
});

describe("SHADER_MATERIAL_PREFIXES", () => {
  it("has vertex prefix with matrices", () => {
    expect(SHADER_MATERIAL_PREFIXES.vertex).toContain("modelViewMatrix");
    expect(SHADER_MATERIAL_PREFIXES.vertex).toContain("projectionMatrix");
  });

  it("has fragment prefix with precision", () => {
    expect(SHADER_MATERIAL_PREFIXES.fragment).toContain("precision");
  });
});
