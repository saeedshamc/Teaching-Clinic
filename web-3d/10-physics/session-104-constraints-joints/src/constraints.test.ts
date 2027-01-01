import { describe, it, expect } from 'vitest';
import {
  vec3, add, sub, scale, dot, length,
  createDistanceJoint, solveDistanceJoint,
  createHingeJoint, solveHingeJoint,
  createSpringJoint, applySpringJoint,
  createFixedJoint, solveFixedJoint,
  JointSolver,
  type JointBody,
} from './constraints';

const body = (id: string, pos = vec3(), mass = 1): JointBody => ({
  id, position: { ...pos }, velocity: vec3(),
  inverseMass: 1 / mass,
});
const staticBody = (id: string, pos = vec3()): JointBody => ({
  id, position: { ...pos }, velocity: vec3(), inverseMass: 0, isStatic: true,
});

describe('constraints & joints', () => {
  it('distance joint pulls bodies to rest length', () => {
    const a = body('a', vec3(0, 0, 0));
    const b = body('b', vec3(0, 5, 0)); // 5 apart
    const j = createDistanceJoint('d', a, b, vec3(), vec3(), 2, 1, 0);
    solveDistanceJoint(j);
    const dist = length(sub(b.position, a.position));
    expect(dist).toBeCloseTo(2, 1);
  });

  it('distance joint is rigid when stiffness=1', () => {
    const a = body('a', vec3(0, 0, 0));
    const b = body('b', vec3(3, 0, 0));
    const j = createDistanceJoint('d', a, b, vec3(), vec3(), 3, 1, 0);
    solveDistanceJoint(j);
    // Already at rest — no movement
    expect(b.position.x).toBeCloseTo(3, 5);
  });

  it('distance joint ignores static bodies correctly', () => {
    const anchor = staticBody('anchor', vec3(0, 0, 0));
    const ball = body('ball', vec3(0, 5, 0));
    const j = createDistanceJoint('d', anchor, ball, vec3(), vec3(), 3, 1, 0);
    solveDistanceJoint(j);
    // Static doesn't move; ball pulled to distance 3
    expect(anchor.position.y).toBe(0);
    expect(length(ball.position)).toBeCloseTo(3, 1);
  });

  it('hinge keeps bodies at pivot', () => {
    const a = body('a', vec3(-1, 0, 0));
    const b = body('b', vec3(1, 0, 0));
    const pivot = vec3(0, 1, 0);
    const j = createHingeJoint('h', a, b, pivot, vec3(0, 1, 0));
    solveHingeJoint(j);
    // Both pulled toward pivot
    expect(length(sub(a.position, pivot))).toBeLessThan(length(sub(vec3(-1,0,0), pivot)));
    expect(length(sub(b.position, pivot))).toBeLessThan(length(sub(vec3(1,0,0), pivot)));
  });

  it('spring pulls stretched bodies together over time', () => {
    const a = body('a', vec3(0, 0, 0));
    const b = body('b', vec3(0, 10, 0));
    const j = createSpringJoint('s', a, b, vec3(), vec3(), 3, 80, 4);
    // Simulate several steps
    for (let i = 0; i < 120; i++) {
      applySpringJoint(j, 1 / 60);
      a.position = add(a.position, scale(a.velocity, 1 / 60));
      b.position = add(b.position, scale(b.velocity, 1 / 60));
    }
    const dist = length(sub(b.position, a.position));
    expect(dist).toBeLessThan(6); // pulled in from 10
    expect(dist).toBeGreaterThan(1); // didn't collapse
  });

  it('fixed joint keeps anchors coincident', () => {
    const a = body('a', vec3(0, 0, 0));
    const b = body('b', vec3(1, 0, 0));
    const j = createFixedJoint('f', a, b, vec3(0.5, 0, 0), vec3(-0.5, 0, 0));
    solveFixedJoint(j);
    const anchorA = add(a.position, j.localOffsetA);
    const anchorB = add(b.position, j.localOffsetB);
    expect(length(sub(anchorA, anchorB))).toBeLessThan(0.1);
  });

  it('solver runs multiple iterations', () => {
    const solver = new JointSolver();
    solver.iterations = 5;
    const a = body('a', vec3(0, 0, 0));
    const b = body('b', vec3(0, 4, 0));
    solver.add(createDistanceJoint('d', a, b, vec3(), vec3(), 2, 1, 0));
    solver.solvePositions();
    const dist = length(sub(b.position, a.position));
    expect(dist).toBeCloseTo(2, 1);
  });

  it('disabled joint does nothing', () => {
    const a = body('a', vec3(0, 0, 0));
    const b = body('b', vec3(0, 5, 0));
    const j = createDistanceJoint('d', a, b, vec3(), vec3(), 2, 1, 0);
    j.enabled = false;
    solveDistanceJoint(j);
    expect(length(sub(b.position, a.position))).toBeCloseTo(5, 5);
  });

  it('spring is stable (does not explode)', () => {
    const a = body('a', vec3(0, 0, 0));
    const b = body('b', vec3(0, 5, 0));
    const j = createSpringJoint('s', a, b, vec3(), vec3(), 2, 50, 8);
    for (let i = 0; i < 300; i++) {
      applySpringJoint(j, 1 / 60);
      a.position = add(a.position, scale(a.velocity, 1 / 60));
      b.position = add(b.position, scale(b.velocity, 1 / 60));
    }
    expect(Number.isFinite(a.position.y)).toBe(true);
    expect(Number.isFinite(b.position.y)).toBe(true);
    expect(length(b.velocity)).toBeLessThan(50);
  });
});
