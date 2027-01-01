// WebGPU fundamentals — adapter/device lifecycle, features, limits, WGSL intro.
// NOTE: real WebGPU needs a browser+GPU; this module models the API surface
// so the concepts are testable in Node. See session README for browser usage.

export interface GPUFeature {
  name: string;
  stage: 'stable' | 'experimental';
}

// Current WebGPU feature landscape (as of 2025).
export const WEBGPU_FEATURES: GPUFeature[] = [
  { name: 'depth-clip-control', stage: 'stable' },
  { name: 'depth32float-stencil8', stage: 'stable' },
  { name: 'texture-compression-bc', stage: 'stable' },
  { name: 'texture-compression-etc2', stage: 'stable' },
  { name: 'texture-compression-astc', stage: 'stable' },
  { name: 'timestamp-query', stage: 'stable' },
  { name: 'bgra8unorm-storage', stage: 'stable' },
  { name: 'float32-filterable', stage: 'stable' },
  { name: 'indirect-first-instance', stage: 'stable' },
  { name: 'shader-f16', stage: 'stable' },
  { name: 'rg11b10ufloat-renderable', stage: 'stable' },
  { name: 'dual-source-blending', stage: 'stable' },
  { name: 'core-features-and-limits', stage: 'stable' },
  { name: 'subgroups', stage: 'experimental' },
  { name: 'mesh-shading', stage: 'experimental' },
  { name: 'ray-tracing', stage: 'experimental' },
  { name: 'ray-query', stage: 'experimental' },
];

export function isFeatureStable(name: string): boolean {
  const f = WEBGPU_FEATURES.find(f => f.name === name);
  return f?.stage === 'stable';
}

// --- Feature detection (browser side — guarded) ---

export interface WebGPUAvailability {
  supported: boolean;
  reason?: string;
}

// navigator.gpu check — safe in any environment.
export function detectWebGPU(globalObj: { navigator?: { gpu?: unknown } } = globalThis as never): WebGPUAvailability {
  const gpu = globalObj?.navigator?.gpu;
  if (!gpu) return { supported: false, reason: 'navigator.gpu not available' };
  return { supported: true };
}

// --- Adapter request lifecycle (modeled) ---

export type AdapterRequestState = 'idle' | 'requesting' | 'ready' | 'error' | 'unavailable';

export interface AdapterInfo {
  vendor: string;
  architecture: string;
  device: string;
  description: string;
}

export class GPUAdapterManager {
  state: AdapterRequestState = 'idle';
  adapter: AdapterInfo | null = null;
  features = new Set<string>();
  limits = new Map<string, number>();
  private error: string | null = null;

  async requestAdapter(options?: { powerPreference?: 'low-power' | 'high-performance' }): Promise<AdapterInfo | null> {
    this.state = 'requesting';
    try {
      // Browser: const adapter = await navigator.gpu.requestAdapter(options)
      // In Node/tests we simulate.
      this.adapter = {
        vendor: 'apple',
        architecture: 'metal-3',
        device: '',
        description: 'Apple M-series (simulated)',
      };
      this.features = new Set(WEBGPU_FEATURES.filter(f => f.stage === 'stable').map(f => f.name));
      this.limits.set('maxBufferSize', 256 * 1024 * 1024);
      this.limits.set('maxTextureDimension2D', 8192);
      this.state = 'ready';
      return this.adapter;
    } catch (e) {
      this.error = String(e);
      this.state = 'unavailable';
      return null;
    }
  }

  hasFeature(name: string) { return this.features.has(name); }
  getLimit(name: string) { return this.limits.get(name); }
  getError() { return this.error; }
}

// --- Device ---

export interface GPUDeviceInfo {
  adapter: AdapterInfo;
  features: Set<string>;
}

export class GPUDeviceManager {
  device: GPUDeviceInfo | null = null;
  lost = false;
  private lostReason: GPUDeviceLostReason | null = null;

  async requestDevice(adapter: GPUAdapterManager, requiredFeatures: string[] = [], requiredLimits?: Record<string, number>): Promise<GPUDeviceInfo | null> {
    // Check required features are supported
    for (const f of requiredFeatures) {
      if (!adapter.hasFeature(f)) return null;
    }
    if (requiredLimits) {
      for (const [k, v] of Object.entries(requiredLimits)) {
        const limit = adapter.getLimit(k);
        if (limit !== undefined && limit < v) return null;
      }
    }
    this.device = { adapter: adapter.adapter!, features: new Set(requiredFeatures) };
    return this.device;
  }

  onDeviceLost(reason: GPUDeviceLostReason) {
    this.lost = true;
    this.lostReason = reason;
  }

  getLostReason() { return this.lostReason; }
}

export type GPUDeviceLostReason = 'unknown' | 'destroyed' | 'callback-error' | 'internal-error' | 'out-of-memory';

// --- WGSL shader intro ---

// Minimal WGSL vertex+fragment pair (for docs/tests — real usage needs GPU).
export const WGSL_HELLO = /* wgsl */ `
struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vs_main(@location(0) position: vec3f, @location(1) uv: vec2f) -> VertexOutput {
  var out: VertexOutput;
  out.position = vec4f(position, 1.0);
  out.uv = uv;
  return out;
}

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4f {
  return vec4f(in.uv, 0.5, 1.0);
}
`;

// WGSL compute shader — parallel data processing.
export const WGSL_COMPUTE = /* wgsl */ `
@group(0) @binding(0) var<storage, read_write> data: array<f32>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i < arrayLength(&data)) {
    data[i] = data[i] * 2.0; // e.g., scale all values
  }
}
`;

// --- WebGPU vs WebGL mental model ---

export interface APIComparison {
  aspect: string;
  webgl: string;
  webgpu: string;
}

export const WEBGPU_VS_WEBGL: APIComparison[] = [
  { aspect: 'Shader language', webgl: 'GLSL ES 1.0/3.0', webgpu: 'WGSL' },
  { aspect: 'Pipeline', webgl: 'Implicit state machine', webgpu: 'Explicit pipeline objects' },
  { aspect: 'Compute', webgl: 'Limited (WebGL2 transforms)', webgpu: 'Full compute shaders' },
  { aspect: 'Memory', webgl: 'Opaque buffers', webgpu: 'Explicit buffers/textures with usage flags' },
  { aspect: 'Async', webgl: 'Synchronous calls', webgpu: 'Async device/queue' },
  { aspect: 'Validation', webgl: 'Driver-dependent', webgpu: 'Spec-defined validation' },
];
