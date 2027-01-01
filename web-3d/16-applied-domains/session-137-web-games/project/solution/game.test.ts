import { describe, it, expect } from 'vitest';
import { Game, HighScoreManager, type GameEntity } from './game.js';

const makePlayer = (): GameEntity => ({
  id: 'player', position: { x: 0, y: 0, z: 0 }, velocity: { x: 0, y: 0, z: 0 },
  size: 0.5, type: 'player',
});

const makePickup = (x = 1): GameEntity => ({
  id: 'pickup1', velocity: { x: 0, y: 0, z: 0 },
  size: 0.3, type: 'pickup', position: { x, y: 0, z: 0 },
});

const makeEnemy = (x = 2): GameEntity => ({
  id: 'enemy1', velocity: { x: 0, y: 0, z: 0 },
  size: 0.5, type: 'enemy', position: { x, y: 0, z: 0 },
});

describe('game state', () => {
  it('starts with initial state', () => {
    const game = new Game();
    expect(game.state.score).toBe(0);
    expect(game.state.lives).toBe(3);
    expect(game.state.gameOver).toBe(false);
  });
});

describe('entity management', () => {
  it('adds and removes entities', () => {
    const game = new Game();
    const player = makePlayer();
    game.addEntity(player);
    game.addEntity(makePickup());
    expect(game.entities).toHaveLength(2);
    game.removeEntity('pickup1');
    expect(game.entities).toHaveLength(1);
  });
});

describe('input handling', () => {
  it('handles keyboard input', () => {
    const game = new Game();
    game.handleInput('ArrowLeft', true);
    const player = makePlayer();
    game.addEntity(player);
    const initialX = player.position.x;
    game.update(0.1);
    expect(player.position.x).toBeLessThan(initialX);
  });
});

describe('collision detection', () => {
  it('pickup increases score', () => {
    const game = new Game();
    const player = makePlayer();
    game.addEntity(player);
    game.addEntity(makePickup(0.4));
    game.update(0.016);
    expect(game.state.score).toBe(10);
    expect(game.entities.find(e => e.id === 'pickup1')).toBeUndefined();
  });
  it('enemy decreases lives', () => {
    const game = new Game();
    const player = makePlayer();
    game.addEntity(player);
    game.addEntity(makeEnemy(0.4));
    game.update(0.016);
    expect(game.state.lives).toBe(2);
  });
  it('game over when lives = 0', () => {
    const game = new Game();
    game.state.lives = 1;
    const player = makePlayer();
    game.addEntity(player);
    game.addEntity(makeEnemy(0.4));
    game.update(0.016);
    expect(game.state.gameOver).toBe(true);
  });
});

describe('pause/resume', () => {
  it('pauses game', () => {
    const game = new Game();
    const player = makePlayer();
    game.addEntity(player);
    game.pause();
    const x = player.position.x;
    game.update(0.1);
    expect(player.position.x).toBe(x); // no movement
  });
});

describe('reset', () => {
  it('resets game state', () => {
    const game = new Game();
    game.state.score = 100;
    game.state.lives = 1;
    const player = makePlayer();
    game.addEntity(player);
    game.reset();
    expect(game.state.score).toBe(0);
    expect(game.state.lives).toBe(3);
    expect(game.entities).toHaveLength(0);
  });
});

describe('high scores', () => {
  it('stores and sorts scores', () => {
    const hs = new HighScoreManager();
    hs.add('Alice', 100);
    hs.add('Bob', 200);
    hs.add('Charlie', 150);
    expect(hs.top[0].name).toBe('Bob');
    expect(hs.best).toBe(200);
  });
  it('keeps only top 10', () => {
    const hs = new HighScoreManager();
    for (let i = 0; i < 15; i++) hs.add(`Player${i}`, i * 10);
    expect(hs.top).toHaveLength(10);
  });
});
