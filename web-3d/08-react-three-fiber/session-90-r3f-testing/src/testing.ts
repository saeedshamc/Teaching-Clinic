import { describe, it, expect } from 'vitest';

// Testing strategies for R3F components.
// R3F components are React + Three.js — testing requires mocking GL context
// or testing pure logic extracted from components.

// Pure logic extracted from a component for testability.
interface MeshConfig { color: string; visible: boolean; scale: number }
export function meshConfigFromProps(props: { color?: string; visible?: boolean; scale?: number }): MeshConfig {
  return {
    color: props.color ?? '#ffffff',
    visible: props.visible ?? true,
    scale: props.scale ?? 1,
  };
}

// Animation state machine — pure logic, testable without renderer.
type AnimState = 'idle' | 'hover' | 'active';
interface AnimConfig { hoverScale: number; activeScale: number; lerpSpeed: number }
export function nextAnimState(current: AnimState, event: 'enter' | 'leave' | 'click'): AnimState {
  switch (event) {
    case 'enter': return 'hover';
    case 'leave': return current === 'active' ? 'active' : 'idle';
    case 'click': return 'active';
    default: return current;
  }
}
export function scaleForState(state: AnimState, cfg: AnimConfig): number {
  switch (state) {
    case 'hover': return cfg.hoverScale;
    case 'active': return cfg.activeScale;
    default: return 1;
  }
}

// Easing function for animations (from session 12).
export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

// Frame-based animation tester: simulate frames deterministically.
export class FrameSimulator {
  private time = 0;
  private readonly dt: number;

  constructor(fps = 60) {
    this.dt = 1 / fps;
  }

  step(): number {
    this.time += this.dt;
    return this.time;
  }

  getTime(): number { return this.time; }
}

// Test that animation reaches target in N frames.
export function simulateLerp(start: number, target: number, speed: number, frames: number): number {
  let value = start;
  for (let i = 0; i < frames; i++) {
    value += (target - value) * speed;
  }
  return value;
}

// Mock Three.js objects for unit testing.
function createMockMesh() {
  return {
    position: { x: 0, y: 0, z: 0, set(x: number, y: number, z: number) { this.x = x; this.y = y; this.z = z; } },
    rotation: { x: 0, y: 0, z: 0 },
    scale: { x: 1, y: 1, z: 1 },
    visible: true,
    userData: {},
  };
}

// Test helper: verify mesh transforms.
function verifyMeshTransform(mesh: ReturnType<typeof createMockMesh>, expected: { x?: number; y?: number; z?: number }) {
  if (expected.x !== undefined) expect(mesh.position.x).toBeCloseTo(expected.x);
  if (expected.y !== undefined) expect(mesh.position.y).toBeCloseTo(expected.y);
  if (expected.z !== undefined) expect(mesh.position.z).toBeCloseTo(expected.z);
}

describe('r3f testing', () => {
  it('meshConfigFromProps applies defaults', () => {
    const cfg = meshConfigFromProps({});
    expect(cfg.color).toBe('#ffffff');
    expect(cfg.visible).toBe(true);
    expect(cfg.scale).toBe(1);
  });

  it('meshConfigFromProps overrides', () => {
    const cfg = meshConfigFromProps({ color: '#ff0000', visible: false, scale: 2 });
    expect(cfg.color).toBe('#ff0000');
    expect(cfg.visible).toBe(false);
    expect(cfg.scale).toBe(2);
  });

  it('animation state machine transitions', () => {
    let state: AnimState = 'idle';
    state = nextAnimState(state, 'enter');
    expect(state).toBe('hover');
    state = nextAnimState(state, 'click');
    expect(state).toBe('active');
    state = nextAnimState(state, 'leave');
    expect(state).toBe('active'); // stays active
    state = nextAnimState('hover', 'leave');
    expect(state).toBe('idle');
  });

  it('scaleForState returns correct scale', () => {
    const cfg = { hoverScale: 1.1, activeScale: 1.2, lerpSpeed: 0.1 };
    expect(scaleForState('idle', cfg)).toBe(1);
    expect(scaleForState('hover', cfg)).toBe(1.1);
    expect(scaleForState('active', cfg)).toBe(1.2);
  });

  it('easeOutCubic eases correctly', () => {
    expect(easeOutCubic(0)).toBe(0);
    expect(easeOutCubic(1)).toBe(1);
    expect(easeOutCubic(0.5)).toBeCloseTo(0.875);
  });

  it('FrameSimulator advances time deterministically', () => {
    const sim = new FrameSimulator(60);
    sim.step(); sim.step(); sim.step();
    expect(sim.getTime()).toBeCloseTo(3 / 60);
  });

  it('simulateLerp converges to target', () => {
    const result = simulateLerp(0, 10, 0.1, 100);
    expect(result).toBeCloseTo(10, 0);
    expect(result).toBeGreaterThan(9.9);
  });

  it('mock mesh supports transforms', () => {
    const mesh = createMockMesh();
    mesh.position.set(1, 2, 3);
    verifyMeshTransform(mesh, { x: 1, y: 2, z: 3 });
    mesh.scale.x = 2;
    expect(mesh.scale.x).toBe(2);
  });
});
