import { describe, it, expect } from "vitest";
import { checkGLSL, getShaderInfo, MINIMAL_VERTEX, MINIMAL_FRAGMENT, GLSL_TYPES } from "./glsl";

describe("checkGLSL", () => {
  it("passes valid vertex shader", () => {
    const result = checkGLSL(MINIMAL_VERTEX, "vertex");
    expect(result.valid).toBe(true);
  });

  it("passes valid fragment shader", () => {
    const result = checkGLSL(MINIMAL_FRAGMENT, "fragment");
    expect(result.valid).toBe(true);
  });

  it("flags missing main", () => {
    const result = checkGLSL("void notMain() {}", "vertex");
    expect(result.valid).toBe(false);
    expect(result.issues).toContain("Missing void main()");
  });

  it("flags missing precision in fragment", () => {
    const code = `void main() { gl_FragColor = vec4(1.0); }`;
    const result = checkGLSL(code, "fragment");
    expect(result.issues.some(i => i.includes("precision"))).toBe(true);
  });

  it("flags unbalanced braces", () => {
    const code = `void main() { gl_Position = vec4(0.0); `;
    const result = checkGLSL(code, "vertex");
    expect(result.issues.some(i => i.includes("braces"))).toBe(true);
  });
});

describe("getShaderInfo", () => {
  it("returns vertex info", () => {
    const info = getShaderInfo("vertex");
    expect(info.purpose).toContain("vertex");
    expect(info.runsPerVertex).toBe(true);
    expect(info.outputs).toContain("gl_Position");
  });

  it("returns fragment info", () => {
    const info = getShaderInfo("fragment");
    expect(info.purpose).toContain("pixel");
    expect(info.runsPerVertex).toBe(false);
    expect(info.outputs).toContain("gl_FragColor");
  });
});

describe("GLSL_TYPES", () => {
  it("has scalar types", () => {
    expect(GLSL_TYPES.scalars).toContain("float");
    expect(GLSL_TYPES.scalars).toContain("int");
  });

  it("has vector types", () => {
    expect(GLSL_TYPES.vectors).toContain("vec3");
    expect(GLSL_TYPES.vectors).toContain("vec4");
  });

  it("has matrix types", () => {
    expect(GLSL_TYPES.matrices).toContain("mat4");
  });
});
