import { describe, it, expect } from 'vitest';
import {
  vec3, sub, cross, normalize, dot,
  mat4Identity, mat4Multiply, mat4Perspective, mat4LookAt, transformPoint,
  RAW_WEBGL2_VERTEX, RAW_WEBGL2_FRAGMENT,
  createTriangleGeometry, WEBGL2_ABSTRACTIONS, RAW_WEBGL2_SETUP,
} from './rawWebGL2';

describe('raw webgl2', () => {
  it('vector operations work', () => {
    const a = vec3(1, 0, 0), b = vec3(0, 1, 0);
    expect(cross(a, b)).toEqual(vec3(0, 0, 1));
    expect(dot(a, b)).toBe(0);
    expect(normalize(vec3(0, 0, 10))).toEqual(vec3(0, 0, 1));
  });

  it('mat4 identity', () => {
    const m = mat4Identity();
    expect(m[0]).toBe(1);
    expect(m[5]).toBe(1);
    expect(m[15]).toBe(1);
    expect(m[1]).toBe(0);
  });

  it('mat4 multiply', () => {
    const a = mat4Identity();
    const b = mat4Identity();
    const c = mat4Multiply(a, b);
    expect(c[0]).toBe(1);
    expect(c[15]).toBe(1);
  });

  it('perspective matrix has correct structure', () => {
    const m = mat4Perspective(Math.PI / 3, 1.6, 0.1, 100);
    expect(m[0]).toBeCloseTo(1 / Math.tan(Math.PI / 6) / 1.6, 3);
    expect(m[5]).toBeCloseTo(1 / Math.tan(Math.PI / 6), 3);
    expect(m[11]).toBe(-1); // perspective divide
  });

  it('lookAt matrix transforms correctly', () => {
    const eye = vec3(0, 0, 5);
    const target = vec3(0, 0, 0);
    const up = vec3(0, 1, 0);
    const view = mat4LookAt(eye, target, up);
    // Point at origin should be at z=-5 in view space (camera looks down -z)
    const p = transformPoint(view, vec3(0, 0, 0));
    expect(p.z).toBeCloseTo(-5, 3);
  });

  it('transformPoint applies matrix', () => {
    const m = mat4Identity();
    const p = transformPoint(m, vec3(1, 2, 3));
    expect(p).toEqual(vec3(1, 2, 3));
  });

  it('vertex shader is valid GLSL ES 3.0', () => {
    expect(RAW_WEBGL2_VERTEX).toContain('#version 300 es');
    expect(RAW_WEBGL2_VERTEX).toContain('layout(location = 0)');
    expect(RAW_WEBGL2_VERTEX).toContain('gl_Position');
    expect(RAW_WEBGL2_VERTEX).toContain('uModel');
    expect(RAW_WEBGL2_VERTEX).toContain('uProjection');
  });

  it('fragment shader is valid GLSL ES 3.0', () => {
    expect(RAW_WEBGL2_FRAGMENT).toContain('#version 300 es');
    expect(RAW_WEBGL2_FRAGMENT).toContain('out vec4 fragColor');
    expect(RAW_WEBGL2_FRAGMENT).toContain('precision mediump float');
  });

  it('triangle geometry has correct data', () => {
    const geo = createTriangleGeometry();
    expect(geo.positions).toHaveLength(9); // 3 vertices * 3 coords
    expect(geo.normals).toHaveLength(9);
    expect(geo.uvs).toHaveLength(6);
    expect(geo.indices).toEqual(new Uint16Array([0, 1, 2]));
  });

  it('abstractions list covers key concepts', () => {
    const rawOps = WEBGL2_ABSTRACTIONS.map(a => a.raw);
    expect(rawOps).toContain('getContext("webgl2")');
    expect(rawOps).toContain('compileShader + linkProgram');
    expect(rawOps).toContain('uniformMatrix4fv');
    expect(rawOps).toContain('drawArrays/drawElements');
  });

  it('setup code includes all WebGL2 steps', () => {
    expect(RAW_WEBGL2_SETUP).toContain('webgl2');
    expect(RAW_WEBGL2_SETUP).toContain('createShader');
    expect(RAW_WEBGL2_SETUP).toContain('createProgram');
    expect(RAW_WEBGL2_SETUP).toContain('createVertexArray');
    expect(RAW_WEBGL2_SETUP).toContain('drawArrays');
  });
});
