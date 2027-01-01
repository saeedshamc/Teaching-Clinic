import { describe, it, expect } from 'vitest';
import {
  vec3, add, sub, scale, dot, length, normalize, clamp,
  CharacterController, DEFAULT_CONFIG,
  type StaticCollider, type ControllerInput,
} from './character';

const floor: StaticCollider = {
  position: vec3(0, -0.5, 0),
  halfExtents: vec3(50, 0.5, 50),
};

const input = (over: Partial<ControllerInput> = {}): ControllerInput => ({
  moveX: 0, moveZ: 0, run: false, jump: false, ...over,
});

const step = (cc: CharacterController, seconds: number, inp: ControllerInput, yaw = 0) => {
  const dt = 1 / 60;
  for (let t = 0; t < seconds; t += dt) cc.update(dt, inp, yaw);
};

describe('character controller', () => {
  it('falls and lands on floor', () => {
    const cc = new CharacterController([floor]);
    cc.teleport(vec3(0, 5, 0));
    step(cc, 1.5, input());
    expect(cc.state.grounded).toBe(true);
    expect(cc.state.position.y).toBeCloseTo(0, 1);
  });

  it('moves forward on ground', () => {
    const cc = new CharacterController([floor]);
    cc.teleport(vec3(0, 0, 0));
    step(cc, 0.5, input()); // settle
    const start = cc.state.position.x;
    step(cc, 1, input({ moveZ: -1 })); // forward (yaw=0 → -z? check)
    const moved = length(sub(cc.state.position, vec3(start, 0, 0)));
    expect(moved).toBeGreaterThan(0.5);
  });

  it('does not move without input', () => {
    const cc = new CharacterController([floor]);
    cc.teleport(vec3(0, 0, 0));
    step(cc, 0.5, input());
    const p = { ...cc.state.position };
    step(cc, 1, input());
    expect(cc.state.position.x).toBeCloseTo(p.x, 3);
    expect(cc.state.position.z).toBeCloseTo(p.z, 3);
  });

  it('jumps when grounded', () => {
    const cc = new CharacterController([floor]);
    cc.teleport(vec3(0, 0, 0));
    step(cc, 0.3, input());
    expect(cc.state.grounded).toBe(true);

    cc.update(1 / 60, input({ jump: true }));
    expect(cc.state.velocity.y).toBeGreaterThan(0);
    expect(cc.state.grounded).toBe(false);
  });

  it('coyote time allows late jump', () => {
    const cc = new CharacterController([floor]);
    cc.teleport(vec3(0, 0, 0));
    step(cc, 0.3, input());
    // Walk off edge — remove floor temporarily
    cc.setColliders([]);
    step(cc, 0.05, input()); // small airtime, still in coyote
    cc.update(1 / 60, input({ jump: true }));
    expect(cc.state.velocity.y).toBeGreaterThan(0);
  });

  it('blocked by wall', () => {
    const wall: StaticCollider = {
      position: vec3(0, 1, -3),
      halfExtents: vec3(5, 2, 0.3),
    };
    const cc = new CharacterController([floor, wall]);
    cc.teleport(vec3(0, 0, 0));
    step(cc, 0.3, input());
    step(cc, 1.5, input({ moveZ: -1 })); // try to walk through wall (forward = -z)
    expect(cc.state.position.z).toBeGreaterThan(-2.5);
  });

  it('steps onto low ledge', () => {
    const step_: StaticCollider = {
      position: vec3(0, 0.25, -2),
      halfExtents: vec3(3, 0.25, 3),
    };
    const cc = new CharacterController([floor, step_], { stepHeight: 0.5 });
    cc.teleport(vec3(0, 0, 0));
    step(cc, 0.3, input());
    step(cc, 2, input({ moveZ: -1 }));
    // Should be on top of step (y ≈ 0.5) or at least past it
    expect(cc.state.position.z).toBeLessThan(-1);
  });

  it('cannot climb tall wall', () => {
    const tallWall: StaticCollider = {
      position: vec3(0, 1, -2),
      halfExtents: vec3(5, 1, 0.3),
    };
    const cc = new CharacterController([floor, tallWall], { stepHeight: 0.3 });
    cc.teleport(vec3(0, 0, 0));
    step(cc, 0.3, input());
    step(cc, 1.5, input({ moveZ: -1 }));
    expect(cc.state.position.y).toBeLessThan(1.5); // didn't climb 2m wall
  });

  it('run is faster than walk', () => {
    const ccWalk = new CharacterController([floor]);
    const ccRun = new CharacterController([floor]);
    ccWalk.teleport(vec3(0, 0, 0));
    ccRun.teleport(vec3(0, 0, 0));
    step(ccWalk, 0.3, input());
    step(ccRun, 0.3, input());
    step(ccWalk, 1, input({ moveZ: -1 }));
    step(ccRun, 1, input({ moveZ: -1, run: true }));
    const walkDist = length(ccWalk.state.position);
    const runDist = length(ccRun.state.position);
    expect(runDist).toBeGreaterThan(walkDist * 1.3);
  });

  it('default config values', () => {
    expect(DEFAULT_CONFIG.height).toBe(1.7);
    expect(DEFAULT_CONFIG.walkSpeed).toBe(4);
    expect(DEFAULT_CONFIG.jumpVelocity).toBeGreaterThan(5);
  });
});
