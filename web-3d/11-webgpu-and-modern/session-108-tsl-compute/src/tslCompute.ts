// TSL deep dive + compute shaders — node graph evaluator (CPU-side for tests)
// and compute dispatch simulation.

export type TSLValue = number | [number, number] | [number, number, number] | [number, number, number, number];

export interface TSLNode {
  type: string;
  inputs: TSLNode[];
  value?: TSLValue;
}

export function node(type: string, ...inputs: TSLNode[]): TSLNode {
  return { type, inputs };
}
export const f32 = (v: number): TSLNode => ({ type: 'float', inputs: [], value: v });
export const v2n = (x: number, y: number): TSLNode => ({ type: 'vec2', inputs: [], value: [x, y] });
export const v3n = (x: number, y: number, z: number): TSLNode => ({ type: 'vec3', inputs: [], value: [x, y, z] });
export const v4n = (x: number, y: number, z: number, w: number): TSLNode => ({ type: 'vec4', inputs: [], value: [x, y, z, w] });

// Uniform/time inputs (evaluated from context)
export const timeNode = (): TSLNode => ({ type: 'time', inputs: [] });
export const uvNode = (): TSLNode => ({ type: 'uv', inputs: [] });
export const positionNode = (): TSLNode => ({ type: 'position', inputs: [] });

// --- CPU evaluator for scalar/vector math nodes ---

export interface EvalContext {
  time?: number;
  uv?: [number, number];
  position?: [number, number, number];
  varyings?: Record<string, TSLValue>;
}

function toNum(v: TSLValue): number {
  return Array.isArray(v) ? v[0] : v;
}

function broadcast(n: TSLNode, ctx: EvalContext): TSLValue {
  return evalNode(n, ctx);
}

// Evaluate a TSL graph to a concrete value (CPU simulation).
export function evalNode(n: TSLNode, ctx: EvalContext = {}): TSLValue {
  const t = ctx.time ?? 0;

  switch (n.type) {
    case 'float': return n.value as number;
    case 'vec2': case 'vec3': case 'vec4': return n.value as TSLValue;
    case 'time': return t;
    case 'uv': return ctx.uv ?? [0, 0];
    case 'position': return ctx.position ?? [0, 0, 0];

    case 'add': {
      const a = evalNode(n.inputs[0], ctx);
      const b = evalNode(n.inputs[1], ctx);
      if (Array.isArray(a) && Array.isArray(b)) {
        return a.map((x, i) => x + (b[i] ?? 0)) as TSLValue;
      }
      return toNum(a) + toNum(b);
    }
    case 'sub': {
      const a = evalNode(n.inputs[0], ctx);
      const b = evalNode(n.inputs[1], ctx);
      if (Array.isArray(a) && Array.isArray(b)) {
        return a.map((x, i) => x - (b[i] ?? 0)) as TSLValue;
      }
      return toNum(a) - toNum(b);
    }
    case 'mul': {
      const a = evalNode(n.inputs[0], ctx);
      const b = evalNode(n.inputs[1], ctx);
      if (Array.isArray(a) && typeof b === 'number') {
        return a.map(x => x * b) as TSLValue;
      }
      if (typeof a === 'number' && Array.isArray(b)) {
        return b.map(x => x * a) as TSLValue;
      }
      if (Array.isArray(a) && Array.isArray(b)) {
        return a.map((x, i) => x * (b[i] ?? 0)) as TSLValue;
      }
      return toNum(a) * toNum(b);
    }
    case 'div': {
      const a = evalNode(n.inputs[0], ctx);
      const b = evalNode(n.inputs[1], ctx);
      if (Array.isArray(a)) return a.map(x => x / toNum(b)) as TSLValue;
      return toNum(a) / toNum(b);
    }
    case 'sin': return Math.sin(toNum(evalNode(n.inputs[0], ctx)));
    case 'cos': return Math.cos(toNum(evalNode(n.inputs[0], ctx)));
    case 'abs': return Math.abs(toNum(evalNode(n.inputs[0], ctx)));
    case 'pow': return Math.pow(toNum(evalNode(n.inputs[0], ctx)), toNum(evalNode(n.inputs[1], ctx)));
    case 'sqrt': return Math.sqrt(toNum(evalNode(n.inputs[0], ctx)));

    case 'dot': {
      const a = evalNode(n.inputs[0], ctx) as number[];
      const b = evalNode(n.inputs[1], ctx) as number[];
      return a.reduce((s, x, i) => s + x * (b[i] ?? 0), 0);
    }
    case 'length': {
      const v = evalNode(n.inputs[0], ctx) as number[];
      return Math.hypot(...v);
    }
    case 'normalize': {
      const v = evalNode(n.inputs[0], ctx) as number[];
      const l = Math.hypot(...v) || 1;
      return v.map(x => x / l) as TSLValue;
    }
    case 'mix': {
      const a = evalNode(n.inputs[0], ctx);
      const b = evalNode(n.inputs[1], ctx);
      const t = toNum(evalNode(n.inputs[2], ctx));
      if (Array.isArray(a) && Array.isArray(b)) {
        return a.map((x, i) => x + (b[i] - x) * t) as TSLValue;
      }
      return toNum(a) + (toNum(b) - toNum(a)) * t;
    }
    case 'clamp': {
      const v = toNum(evalNode(n.inputs[0], ctx));
      const lo = toNum(evalNode(n.inputs[1], ctx));
      const hi = toNum(evalNode(n.inputs[2], ctx));
      return Math.max(lo, Math.min(hi, v));
    }
    case 'smoothstep': {
      const e0 = toNum(evalNode(n.inputs[0], ctx));
      const e1 = toNum(evalNode(n.inputs[1], ctx));
      const x = toNum(evalNode(n.inputs[2], ctx));
      const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0 || 1)));
      return t * t * (3 - 2 * t);
    }
    case 'step': {
      const edge = toNum(evalNode(n.inputs[0], ctx));
      const x = toNum(evalNode(n.inputs[1], ctx));
      return x < edge ? 0 : 1;
    }

    default:
      // Varying/uniform lookup
      if (ctx.varyings && n.type in ctx.varyings) return ctx.varyings[n.type];
      return 0;
  }
}

// --- Shader graph builder helpers (TSL-style API) ---

export const tsl = {
  float: f32,
  vec2: v2n,
  vec3: v3n,
  vec4: v4n,
  add: (a: TSLNode, b: TSLNode) => node('add', a, b),
  sub: (a: TSLNode, b: TSLNode) => node('sub', a, b),
  mul: (a: TSLNode, b: TSLNode) => node('mul', a, b),
  div: (a: TSLNode, b: TSLNode) => node('div', a, b),
  sin: (a: TSLNode) => node('sin', a),
  cos: (a: TSLNode) => node('cos', a),
  pow: (a: TSLNode, b: TSLNode) => node('pow', a, b),
  sqrt: (a: TSLNode) => node('sqrt', a),
  dot: (a: TSLNode, b: TSLNode) => node('dot', a, b),
  length: (a: TSLNode) => node('length', a),
  normalize: (a: TSLNode) => node('normalize', a),
  mix: (a: TSLNode, b: TSLNode, t: TSLNode) => node('mix', a, b, t),
  clamp: (v: TSLNode, lo: TSLNode, hi: TSLNode) => node('clamp', v, lo, hi),
  smoothstep: (e0: TSLNode, e1: TSLNode, x: TSLNode) => node('smoothstep', e0, e1, x),
  step: (edge: TSLNode, x: TSLNode) => node('step', edge, x),
  time: timeNode,
  uv: uvNode,
  position: positionNode,
};

// --- Compute shader simulation ---

export interface ComputeBuffer {
  data: Float32Array;
  stride: number; // floats per element
}

export interface ComputeDispatch {
  workgroupSize: [number, number, number];
  totalInvocations: number;
}

// Simulate a compute pass over a buffer — applies a JS function per element.
export function dispatchCompute(
  buffer: ComputeBuffer,
  workgroupSize: [number, number, number],
  fn: (element: Float32Array, index: number, globalId: [number, number, number]) => void,
): ComputeDispatch {
  const count = buffer.data.length / buffer.stride;
  const [wx, wy, wz] = workgroupSize;
  const workgroupsX = Math.ceil(count / wx);
  const workgroupsY = Math.ceil(1 / wy);
  const workgroupsZ = Math.ceil(1 / wz);

  for (let i = 0; i < count; i++) {
    const gx = i % wx + (i / wx | 0) * wx; // simplified global id
    const element = buffer.data.subarray(i * buffer.stride, (i + 1) * buffer.stride);
    fn(element as Float32Array, i, [i, 0, 0]);
  }

  return {
    workgroupSize,
    totalInvocations: workgroupsX * workgroupsY * workgroupsZ * wx * wy * wz,
  };
}

// Particle update compute (CPU simulation of the WGSL from session 107).
export function simulateParticles(
  particles: Float32Array, // [x,y,z,vx,vy,vz,life] * count
  count: number,
  dt: number,
  gravity: number,
  floorY: number,
  bounce: number,
) {
  const stride = 7;
  for (let i = 0; i < count; i++) {
    const o = i * stride;
    // velocity
    particles[o + 4] -= gravity * dt;         // vy -= g*dt
    // position
    particles[o + 0] += particles[o + 3] * dt;
    particles[o + 1] += particles[o + 4] * dt;
    particles[o + 2] += particles[o + 5] * dt;
    // floor bounce
    if (particles[o + 1] < floorY) {
      particles[o + 1] = floorY;
      particles[o + 4] = -particles[o + 4] * bounce;
      particles[o + 3] *= 0.98;
      particles[o + 5] *= 0.98;
    }
    // life
    particles[o + 6] -= dt;
  }
}
