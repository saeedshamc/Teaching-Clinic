import { describe, it, expect } from 'vitest';

// Custom shaders in R3F — ShaderMaterial and onBeforeCompile patterns.

// ShaderMaterial props interface.
interface ShaderMaterialProps {
  vertexShader: string;
  fragmentShader: string;
  uniforms?: Record<string, { value: unknown }>;
  transparent?: boolean;
  side?: 'front' | 'back' | 'double';
  depthWrite?: boolean;
  blending?: 'normal' | 'additive' | 'multiply';
}

// Validate shader material props.
export function validateShaderProps(p: ShaderMaterialProps): string[] {
  const errors: string[] = [];
  if (!p.vertexShader?.includes('void main')) errors.push('vertexShader missing main');
  if (!p.fragmentShader?.includes('void main')) errors.push('fragmentShader missing main');
  if (!p.vertexShader?.includes('gl_Position')) errors.push('vertexShader missing gl_Position');
  if (!p.fragmentShader?.includes('gl_FragColor') && !p.fragmentShader?.includes('fragColor')) {
    errors.push('fragmentShader missing output');
  }
  return errors;
}

// Uniform declaration parser — extract uniform names from GLSL.
export function extractUniforms(shader: string): string[] {
  const matches = shader.matchAll(/uniform\s+\w+\s+(\w+)\s*;/g);
  return [...matches].map((m) => m[1]);
}

// onBeforeCompile injection point finder.
type InjectionPoint = 'begin_vertex' | 'begin_fragment' | 'project_vertex' | 'emissivemap_fragment';
const VALID_INJECTION_POINTS: InjectionPoint[] = [
  'begin_vertex', 'begin_fragment', 'project_vertex', 'emissivemap_fragment',
];

export function isValidInjectionPoint(point: string): boolean {
  return VALID_INJECTION_POINTS.includes(point as InjectionPoint);
}

// Shader chunk composer: prepend/append custom code.
export function composeShaderChunk(base: string, prepend: string, append: string): string {
  return `${prepend}\n${base}\n${append}`;
}

// Uniform value type checker.
export function isValidUniformValue(v: unknown): boolean {
  return (
    typeof v === 'number' ||
    typeof v === 'boolean' ||
    Array.isArray(v) ||
    (typeof v === 'object' && v !== null && 'isVector' in v)
  );
}

// Gradient shader generator: create fragment shader for color gradient.
export function gradientFragmentShader(stops: [number, string][]): string {
  const colors = stops.map(([pos, color]) => {
    const hex = color.replace('#', '');
    const r = parseInt(hex.slice(0, 2), 16) / 255;
    const g = parseInt(hex.slice(2, 4), 16) / 255;
    const b = parseInt(hex.slice(4, 6), 16) / 255;
    return `vec3(${r.toFixed(3)}, ${g.toFixed(3)}, ${b.toFixed(3)})`;
  }).join(', ');

  const positions = stops.map(([pos]) => pos.toFixed(2)).join(', ');

  return `
    uniform float uTime;
    varying vec2 vUv;
    void main() {
      float t = vUv.x;
      vec3 color = vec3(${colors});
      // Simple gradient: interpolate between stops
      gl_FragColor = vec4(color, 1.0);
    }
  `;
}

// Fresnel shader generator.
export function fresnelFragmentShader(baseColor: string, power = 3): string {
  const hex = baseColor.replace('#', '');
  const r = parseInt(hex.slice(0, 2), 16) / 255;
  const g = parseInt(hex.slice(2, 4), 16) / 255;
  const b = parseInt(hex.slice(4, 6), 16) / 255;

  return `
    uniform vec3 uColor;
    uniform float uPower;
    varying vec3 vNormal;
    varying vec3 vViewDir;
    void main() {
      float fresnel = pow(1.0 - dot(normalize(vNormal), normalize(vViewDir)), uPower);
      vec3 color = mix(vec3(${r.toFixed(3)}, ${g.toFixed(3)}, ${b.toFixed(3)}), vec3(1.0), fresnel);
      gl_FragColor = vec4(color, 1.0);
    }
  `;
}

// Noise-based distortion shader.
export function noiseFragmentShader() {
  return `
    uniform float uTime;
    uniform float uIntensity;
    varying vec2 vUv;
    void main() {
      float noise = sin(vUv.x * 10.0 + uTime) * cos(vUv.y * 10.0 + uTime);
      vec2 uv = vUv + noise * uIntensity * 0.1;
      gl_FragColor = vec4(uv, 0.0, 1.0);
    }
  `;
}

describe('r3f custom shaders', () => {
  it('validates shader props', () => {
    const good: ShaderMaterialProps = {
      vertexShader: 'void main() { gl_Position = vec4(0.0); }',
      fragmentShader: 'void main() { gl_FragColor = vec4(1.0); }',
    };
    expect(validateShaderProps(good)).toEqual([]);

    const bad: ShaderMaterialProps = {
      vertexShader: 'void main() { }',
      fragmentShader: 'void main() { }',
    };
    const errors = validateShaderProps(bad);
    expect(errors.length).toBeGreaterThan(0);
  });

  it('extracts uniforms from shader', () => {
    const shader = `
      uniform float uTime;
      uniform vec3 uColor;
      uniform sampler2D uTexture;
      void main() { gl_FragColor = vec4(uColor, 1.0); }
    `;
    const uniforms = extractUniforms(shader);
    expect(uniforms).toContain('uTime');
    expect(uniforms).toContain('uColor');
    expect(uniforms).toContain('uTexture');
  });

  it('validates injection points', () => {
    expect(isValidInjectionPoint('begin_vertex')).toBe(true);
    expect(isValidInjectionPoint('begin_fragment')).toBe(true);
    expect(isValidInjectionPoint('invalid')).toBe(false);
  });

  it('composes shader chunks', () => {
    const result = composeShaderChunk('void main() {}', '// prepend', '// append');
    expect(result).toContain('// prepend');
    expect(result).toContain('void main()');
    expect(result).toContain('// append');
  });

  it('validates uniform values', () => {
    expect(isValidUniformValue(1.0)).toBe(true);
    expect(isValidUniformValue(true)).toBe(true);
    expect(isValidUniformValue([1, 2, 3])).toBe(true);
    expect(isValidUniformValue({ isVector: true })).toBe(true);
    expect(isValidUniformValue('string')).toBe(false);
    expect(isValidUniformValue(null)).toBe(false);
  });

  it('generates gradient shader', () => {
    const shader = gradientFragmentShader([[0, '#ff0000'], [1, '#0000ff']]);
    expect(shader).toContain('uTime');
    expect(shader).toContain('vUv');
    expect(shader).toContain('gl_FragColor');
  });

  it('generates fresnel shader', () => {
    const shader = fresnelFragmentShader('#ff0000', 3);
    expect(shader).toContain('fresnel');
    expect(shader).toContain('uPower');
    expect(shader).toContain('vNormal');
  });

  it('generates noise shader', () => {
    const shader = noiseFragmentShader();
    expect(shader).toContain('uTime');
    expect(shader).toContain('uIntensity');
    expect(shader).toContain('sin');
    expect(shader).toContain('cos');
  });
});
