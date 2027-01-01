import { describe, it, expect } from 'vitest';
import { createXRSession, startXRSession, pauseXRSession, endXRSession, updateControllerInput, updateGameEntities, checkCollisions, updateScore, spawnEntity, isGameOver, type XRControllerState, type XRGameEntity } from './capstone.js';

const config = {
  title: 'VR Space Shooter',
  description: 'Test game',
  targetFPS: 60,
  maxPlayers: 1,
  sessionType: 'immersive-vr' as const,
  requiredFeatures: ['local-floor'],
  optionalFeatures: ['bounded-floor'],
};

describe('session management', () => {
  it('creates session', () => {
    const s = createXRSession(config);
    expect(s.state).toBe('idle');
    expect(s.score.score).toBe(0);
  });
  it('starts session', () => {
    let s = createXRSession(config);
    s = startXRSession(s);
    expect(s.state).toBe('running');
  });
  it('pauses and ends', () => {
    let s = createXRSession(config);
    s = startXRSession(s);
    s = pauseXRSession(s);
    expect(s.state).toBe('paused');
    s = endXRSession(s);
    expect(s.state).toBe('ended');
  });
});

describe('controller input', () => {
  it('updates player movement', () => {
    const player = spawnEntity('player', { x: 0, y: 0, z: 0 });
    const entities = [player];
    const controller: XRControllerState = {
      handedness: 'right',
      position: { x: 0, y: 0, z: 0 },
      rotation: { x: 0, y: 0, z: 0, w: 1 },
      buttons: {},
      axes: [0, 0, 0.5, 0], // right stick
    };
    const updated = updateControllerInput([controller], entities);
    expect(updated[0].velocity.x).toBeCloseTo(2.5); // 0.5 * 5
  });
});

describe('entity updates', () => {
  it('moves entities', () => {
    const proj = spawnEntity('projectile', { x: 0, y: 0, z: 0 }, { velocity: { x: 1, y: 0, z: 0 } });
    const updated = updateGameEntities([proj], 0.1);
    expect(updated[0].position.x).toBeCloseTo(0.1);
  });
  it('applies gravity to projectiles', () => {
    const proj = spawnEntity('projectile', { x: 0, y: 10, z: 0 }, { velocity: { x: 0, y: 1, z: 0 } });
    const updated = updateGameEntities([proj], 0.5);
    expect(updated[0].velocity.y).toBeLessThan(1); // gravity applied
  });
});

describe('collisions', () => {
  it('detects projectile-enemy collision', () => {
    const proj = spawnEntity('projectile', { x: 0, y: 0, z: 0 }, { active: true });
    const enemy = spawnEntity('enemy', { x: 0.5, y: 0, z: 0 }, { health: 3 });
    const { collisions, updated } = checkCollisions([proj, enemy]);
    expect(collisions.length).toBeGreaterThan(0);
    expect(updated[1].health).toBe(2); // took damage
  });
  it('kills enemy at 0 health', () => {
    const proj = spawnEntity('projectile', { x: 0, y: 0, z: 0 });
    const enemy = spawnEntity('enemy', { x: 0.5, y: 0, z: 0 }, { health: 1 });
    const { updated } = checkCollisions([proj, enemy]);
    expect(updated[1].active).toBe(false);
    expect(updated[1].health).toBeLessThanOrEqual(0);
  });
});

describe('scoring', () => {
  it('adds kill score', () => {
    let s = createXRSession(config).score;
    s = updateScore(s, { type: 'kill', value: 100 });
    expect(s.score).toBe(100);
    expect(s.kills).toBe(1);
  });
  it('subtracts death penalty', () => {
    let s = createXRSession(config).score;
    s = updateScore(s, { type: 'kill', value: 100 });
    s = updateScore(s, { type: 'death' });
    expect(s.score).toBe(50);
    expect(s.deaths).toBe(1);
  });
});

describe('game over', () => {
  it('ends after 3 deaths', () => {
    let s = createXRSession(config);
    s.score = updateScore(s.score, { type: 'death' });
    s.score = updateScore(s.score, { type: 'death' });
    s.score = updateScore(s.score, { type: 'death' });
    expect(isGameOver(s)).toBe(true);
  });
});
