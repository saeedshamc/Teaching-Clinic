import { describe, it, expect } from 'vitest';
import { validateShaderProps, extractUniforms, isValidInjectionPoint, composeShaderChunk, isValidUniformValue, gradientFragmentShader, fresnelFragmentShader, noiseFragmentShader } from './shaders';

describe('r3f custom shaders', () => {
  it('validates props', () => {
    expect(validateShaderProps({
      vertexShader: 'void main() { gl_Position = vec4(0.0); }',
      fragmentShader: 'void main() { gl_FragColor = vec4(1.0); }',
    })).toEqual([]);
  });
  it('extracts uniforms', () => {
    const u = extractUniforms('uniform float a; uniform vec3 b;');
    expect(u).toEqual(['a', 'b']);
  });
  it('validates injection points', () => {
    expect(isValidInjectionPoint('begin_vertex')).toBe(true);
    expect(isValidInjectionPoint('bad')).toBe(false);
  });
  it('composes chunks', () => {
    expect(composeShaderChunk('mid', 'pre', 'post')).toContain('pre');
  });
  it('validates uniform values', () => {
    expect(isValidUniformValue(1)).toBe(true);
    expect(isValidUniformValue('x')).toBe(false);
  });
  it('generates shaders', () => {
    expect(gradientFragmentShader([[0, '#ff0000']])).toContain('gl_FragColor');
    expect(fresnelFragmentShader('#ff0000')).toContain('fresnel');
    expect(noiseFragmentShader()).toContain('uTime');
  });
});
