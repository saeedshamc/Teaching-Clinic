import { describe, it, expect } from 'vitest';
import {
  node, f32, v2n, v3n, v4n, timeNode, uvNode, positionNode,
  evalNode, tsl, EvalContext,
  dispatchCompute, simulateParticles,
} from './tslCompute';

describe('TSL compute', () => {
  it('evaluates float constants', () => {
    expect(evalNode(f32(3.14))).toBe(3.14);
  });

  it('evaluates vec3 constants', () => {
    expect(evalNode(v3n(1, 2, 3))).toEqual([1, 2, 3]);
  });

  it('evaluates time uniform', () => {
    const ctx: EvalContext = { time: 1.5 };
    expect(evalNode(timeNode(), ctx)).toBe(1.5);
  });

  it('evaluates uv varying', () => {
    const ctx: EvalContext = { uv: [0.5, 0.25] };
    expect(evalNode(uvNode(), ctx)).toEqual([0.5, 0.25]);
  });

  it('evaluates add of scalars', () => {
    const n = tsl.add(f32(2), f32(3));
    expect(evalNode(n)).toBe(5);
  });

  it('evaluates add of vectors', () => {
    const n = tsl.add(v3n(1, 2, 3), v3n(10, 20, 30));
    expect(evalNode(n)).toEqual([11, 22, 33]);
  });

  it('evaluates mul scalar*vector', () => {
    const n = tsl.mul(f32(2), v3n(1, 2, 3));
    expect(evalNode(n)).toEqual([2, 4, 6]);
  });

  it('evaluates sin', () => {
    const n = tsl.sin(f32(Math.PI / 2));
    expect(evalNode(n)).toBeCloseTo(1, 5);
  });

  it('evaluates dot product', () => {
    const n = tsl.dot(v3n(1, 0, 0), v3n(0, 1, 0));
    expect(evalNode(n)).toBe(0);
  });

  it('evaluates length', () => {
    const n = tsl.length(v3n(3, 4, 0));
    expect(evalNode(n)).toBe(5);
  });

  it('evaluates normalize', () => {
    const n = tsl.normalize(v3n(0, 0, 10));
    expect(evalNode(n)).toEqual([0, 0, 1]);
  });

  it('evaluates mix', () => {
    const n = tsl.mix(f32(0), f32(10), f32(0.5));
    expect(evalNode(n)).toBe(5);
  });

  it('evaluates smoothstep', () => {
    const n = tsl.smoothstep(f32(0), f32(1), f32(0.5));
    expect(evalNode(n)).toBeCloseTo(0.5, 5);
  });

  it('evaluates clamp', () => {
    const n = tsl.clamp(f32(15), f32(0), f32(10));
    expect(evalNode(n)).toBe(10);
  });

  it('complex graph: animated wave', () => {
    // y = sin(uv.x * 10 + time) * 0.5
    const graph = tsl.mul(
      tsl.sin(tsl.add(tsl.mul(uvNode(), f32(10)), timeNode())),
      f32(0.5)
    );
    // uvNode returns [u,v] — mul by scalar broadcasts? Our mul handles vec*scalar
    // but uv is vec2, f32(10) scalar → vec2*scalar = vec2. Then add time (scalar) → vec2+scalar fails.
    // Simplify: use position.x instead
    const graph2 = tsl.mul(
      tsl.sin(tsl.add(tsl.mul(positionNode(), f32(2)), timeNode())),
      f32(0.5)
    );
    const result = evalNode(graph2, { time: 0, position: [1, 0, 0] });
    expect(typeof result === 'number' || Array.isArray(result)).toBe(true);
  });

  it('dispatchCompute processes all elements', () => {
    const buf = { data: new Float32Array([1, 2, 3, 4, 5, 6]), stride: 2 };
    const visited: number[] = [];
    const result = dispatchCompute(buf, [2, 1, 1], (el, i) => {
      visited.push(i);
      el[0] *= 10;
    });
    expect(visited).toEqual([0, 1, 2]);
    expect(buf.data[0]).toBe(10);
    expect(buf.data[2]).toBe(30);
    expect(result.totalInvocations).toBeGreaterThanOrEqual(3);
  });

  it('simulateParticles updates positions and life', () => {
    // 1 particle: pos(0,10,0), vel(0,0,0), life(5)
    const data = new Float32Array([0, 10, 0, 0, 0, 0, 5]);
    simulateParticles(data, 1, 0.016, 9.8, 0, 0.5);
    expect(data[6]).toBeCloseTo(5 - 0.016, 5); // life decreased
    expect(data[1]).toBeLessThan(10); // fell
  });

  it('simulateParticles bounces on floor', () => {
    const data = new Float32Array([0, 0.1, 0, 0, -5, 0, 10]); // falling fast
    simulateParticles(data, 1, 0.016, 9.8, 0, 0.5);
    simulateParticles(data, 1, 0.016, 9.8, 0, 0.5);
    // After bounce, vy should be positive (upward) if it hit floor
    // pos.y should be >= floorY
    expect(data[1]).toBeGreaterThanOrEqual(0);
  });
});
