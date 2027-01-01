import { describe, it, expect } from "vitest";
import { TSL_NODES, SHADER_COMPARISON, GLSL_TO_TSL, WHEN_TO_USE, WGSL_BASICS } from "./tsl_wgsl";

describe("TSL_NODES", () => {
  it("has constant nodes", () => {
    expect(TSL_NODES.float).toContain("TSL.float");
    expect(TSL_NODES.vec3).toContain("TSL.vec3");
  });

  it("has math nodes", () => {
    expect(TSL_NODES.sin).toContain("TSL.sin");
    expect(TSL_NODES.mix).toContain("TSL.mix");
    expect(TSL_NODES.smoothstep).toContain("TSL.smoothstep");
  });

  it("has vector ops", () => {
    expect(TSL_NODES.dot).toContain("TSL.dot");
    expect(TSL_NODES.normalize).toContain("TSL.normalize");
  });
});

describe("SHADER_COMPARISON", () => {
  it("has GLSL info", () => {
    expect(SHADER_COMPARISON.GLSL.platform).toContain("WebGL");
    expect(SHADER_COMPARISON.GLSL.status).toContain("Mature");
  });

  it("has TSL info", () => {
    expect(SHADER_COMPARISON.TSL.platform).toContain("Three.js");
    expect(SHADER_COMPARISON.TSL.status).toContain("experimental");
  });

  it("has WGSL info", () => {
    expect(SHADER_COMPARISON.WGSL.platform).toContain("WebGPU");
    expect(SHADER_COMPARISON.WGSL.syntax).toContain("Rust-like");
  });
});

describe("GLSL_TO_TSL", () => {
  it("has basic conversions", () => {
    expect(GLSL_TO_TSL["gl_FragColor = vec4(1.0)"]).toContain("colorNode");
    expect(GLSL_TO_TSL["mix(a, b, t)"]).toContain("mix");
  });
});

describe("WHEN_TO_USE", () => {
  it("has guidance for each", () => {
    expect(WHEN_TO_USE.GLSL.toLowerCase()).toContain("production");
    expect(WHEN_TO_USE.TSL).toContain("Three.js");
    expect(WHEN_TO_USE.WGSL).toContain("WebGPU");
  });
});

describe("WGSL_BASICS", () => {
  it("has WGSL types", () => {
    expect(WGSL_BASICS.types).toContain("f32");
    expect(WGSL_BASICS.types).toContain("vec3<f32>");
  });

  it("has compute shader example", () => {
    expect(WGSL_BASICS.computeExample).toContain("@compute");
    expect(WGSL_BASICS.computeExample).toContain("workgroup_size");
  });
});
