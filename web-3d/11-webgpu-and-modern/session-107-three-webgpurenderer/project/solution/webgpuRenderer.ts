// Three.js WebGPURenderer — backend selection, TSL nodes, render pipeline.
// Models the Three.js r16x+ WebGPU API surface (testable in Node).

export type BackendType = 'webgpu' | 'webgl2';

export interface RendererConfig {
  canvas?: HTMLCanvasElement;
  antialias?: boolean;
  alpha?: boolean;
  powerPreference?: 'low-power' | 'high-performance';
  backend?: BackendType;          // force backend
  forceWebGL?: boolean;           // legacy flag
  requiredLimits?: Record<string, number>;
  requiredFeatures?: string[];
}

export interface RendererInfo {
  backend: BackendType;
  drawCalls: number;
  triangles: number;
  geometries: number;
  textures: number;
}

// Three.js WebGPURenderer init sequence (modeled).
export class WebGPURendererManager {
  renderer: RendererInfo | null = null;
  private canvas: HTMLCanvasElement | null = null;

  async init(config: RendererConfig = {}): Promise<RendererInfo | null> {
    const backend = await this.selectBackend(config);
    if (!backend) return null;

    this.renderer = {
      backend,
      drawCalls: 0,
      triangles: 0,
      geometries: 0,
      textures: 0,
    };
    return this.renderer;
  }

  private async selectBackend(config: RendererConfig): Promise<BackendType | null> {
    // Explicit override
    if (config.backend) return config.backend;
    if (config.forceWebGL) return 'webgl2';

    // Auto-detect
    const hasGPU = typeof navigator !== 'undefined' && 'gpu' in navigator;
    return hasGPU ? 'webgpu' : 'webgl2';
  }

  getBackend(): BackendType | null {
    return this.renderer?.backend ?? null;
  }

  // Simulate a render frame — updates stats.
  render(frame: { drawCalls: number; triangles: number; geometries: number; textures: number }) {
    if (!this.renderer) throw new Error('Renderer not initialized');
    this.renderer.drawCalls = frame.drawCalls;
    this.renderer.triangles = frame.triangles;
    this.renderer.geometries = frame.geometries;
    this.renderer.textures = frame.textures;
  }

  info(): RendererInfo | null {
    return this.renderer ? { ...this.renderer } : null;
  }
}

// --- TSL (Three.js Shading Language) nodes ---

// TSL is a node-based shader system — you build shader graphs in JS/TS.
// These are conceptual models of the node types.

export type TSLNodeType =
  | 'float' | 'vec2' | 'vec3' | 'vec4'
  | 'add' | 'sub' | 'mul' | 'div'
  | 'sin' | 'cos' | 'abs' | 'pow'
  | 'texture' | 'normalMap' | 'position'
  | 'time' | 'uv' | 'vertexColor'
  | 'mix' | 'step' | 'smoothstep'
  | 'dot' | 'cross' | 'length' | 'normalize'
  | 'cameraPosition' | 'modelPosition';

export interface TSLNode {
  type: TSLNodeType;
  inputs: TSLNode[];
  value?: number | number[];
}

export function tslNode(type: TSLNodeType, ...inputs: TSLNode[]): TSLNode {
  return { type, inputs };
}

export function tslFloat(value: number): TSLNode {
  return { type: 'float', inputs: [], value };
}

export function tslVec3(x: number, y: number, z: number): TSLNode {
  return { type: 'vec3', inputs: [], value: [x, y, z] };
}

// Example TSL shader graph: animated fresnel-ish glow
// color = mix(baseColor, glowColor, pow(1 - dot(normal, viewDir), 3))
export function buildFresnelGlowTSL(): TSLNode {
  const normal = tslNode('normalMap');
  const viewDir = tslNode('cameraPosition');
  const dotNV = tslNode('dot', normal, viewDir);
  const oneMinus = tslNode('sub', tslFloat(1), dotNV);
  const fresnel = tslNode('pow', oneMinus, tslFloat(3));
  const baseColor = tslVec3(0.2, 0.4, 0.8);
  const glowColor = tslVec3(1.0, 0.8, 0.2);
  return tslNode('mix', baseColor, glowColor, fresnel);
}

// Example TSL: vertex displacement with time
export function buildWaveDisplacementTSL(amplitude = 0.5, frequency = 2): TSLNode {
  const position = tslNode('position');
  const time = tslNode('time');
  const uv = tslNode('uv');
  const phase = tslNode('mul', uv, tslFloat(frequency));
  const wave = tslNode('sin', tslNode('add', phase, time));
  const disp = tslNode('mul', wave, tslFloat(amplitude));
  return tslNode('add', position, tslNode('vec3', disp, tslFloat(0), tslFloat(0)));
}

// --- Compute shaders in Three.js ---

export interface ComputeNode {
  id: string;
  workgroupSize: [number, number, number];
  wgsl: string;
  bindings: { name: string; type: 'storage' | 'uniform' | 'texture' }[];
}

export function createComputeNode(id: string, wgsl: string, bindings: ComputeNode['bindings']): ComputeNode {
  return { id, workgroupSize: [64, 1, 1], wgsl, bindings };
}

// Example: particle position update compute shader
export const PARTICLE_UPDATE_WGSL = /* wgsl */ `
struct Particle {
  position: vec3f,
  velocity: vec3f,
  life: f32,
};

@group(0) @binding(0) var<storage, read_write> particles: array<Particle>;
@group(0) @binding(1) var<uniform> params: vec4f; // dt, gravity, bounce, floorY

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i < arrayLength(&particles)) {
    var p = particles[i];
    p.velocity.y -= params.y * params.x; // gravity
    p.position += p.velocity * params.x;  // integrate
    if (p.position.y < params.w) {        // floor bounce
      p.position.y = params.w;
      p.velocity.y = -p.velocity.y * params.z;
      p.velocity.x *= 0.98;
      p.velocity.z *= 0.98;
    }
    p.life -= params.x;
    particles[i] = p;
  }
}
`;

// --- Migration guide: WebGPURenderer vs WebGLRenderer ---

export const R3F_MIGRATION = [
  { from: 'new THREE.WebGLRenderer()', to: 'new THREE.WebGPURenderer()' },
  { from: 'renderer.outputColorSpace', to: 'renderer.outputColorSpace (same)' },
  { from: 'GLSL ShaderMaterial', to: 'TSL NodeMaterial or WGSL' },
  { from: 'onBeforeCompile', to: 'TSL node graph' },
  { from: 'WebGLRenderTarget', to: 'GPURenderTarget (auto)' },
  { from: 'THREE.sRGBEncoding', to: 'renderer.outputColorSpace = SRGBColorSpace' },
];
