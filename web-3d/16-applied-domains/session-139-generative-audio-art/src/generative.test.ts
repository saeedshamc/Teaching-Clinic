import { describe, it, expect } from 'vitest';
import { extractBands, normalizeAudio, audioToVisuals, seededRandom, flowField, particleBurst, generatePalette, type AudioData, type Particle } from './generative.js';

describe('audio band extraction', () => {
  it('extracts bass/mid/treble', () => {
    const freq = new Array(100).fill(0.5);
    const bands = extractBands(freq, 44100);
    expect(bands.bass).toBeGreaterThan(0);
    expect(bands.mid).toBeGreaterThan(0);
    expect(bands.treble).toBeGreaterThan(0);
  });
  it('handles empty frequency', () => {
    const bands = extractBands([], 44100);
    expect(bands.bass).toBe(0);
  });
});

describe('audio normalization', () => {
  it('normalizes to 0-1', () => {
    const data = [-2, -1, 0, 1, 2];
    const norm = normalizeAudio(data);
    expect(Math.max(...norm.map(Math.abs))).toBeLessThanOrEqual(1);
  });
});

describe('audio to visuals', () => {
  it('maps audio to visual params', () => {
    const audio: AudioData = {
      frequency: new Array(100).fill(0.5),
      waveform: new Array(100).fill(0),
      volume: 0.8,
    };
    const params = audioToVisuals(audio);
    expect(params.scale).toBeGreaterThan(1);
    expect(params.intensity).toBe(0.8);
    expect(params.colorHue).toBeGreaterThanOrEqual(0);
    expect(params.colorHue).toBeLessThan(360);
  });
});

describe('seeded random', () => {
  it('produces deterministic sequence', () => {
    const r1 = seededRandom(42);
    const r2 = seededRandom(42);
    expect(r1()).toBe(r2());
    expect(r1()).toBe(r2());
  });
  it('different seeds = different sequences', () => {
    const r1 = seededRandom(1);
    const r2 = seededRandom(2);
    expect(r1()).not.toBe(r2());
  });
});

describe('flow field', () => {
  it('moves particles', () => {
    const particles: Particle[] = [
      { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 1 },
    ];
    const noiseFn = () => 0.5;
    const result = flowField(particles, 0, noiseFn);
    expect(result[0].x).not.toBe(0);
    expect(result[0].life).toBeLessThan(1);
  });
});

describe('particle burst', () => {
  it('creates particles based on bass', () => {
    const audio: AudioData = {
      frequency: new Array(100).fill(0.8), // high bass
      waveform: [],
      volume: 1,
    };
    const result = particleBurst([], audio, 10);
    expect(result.length).toBeGreaterThan(0);
  });
});

describe('color palette', () => {
  it('generates hsl colors', () => {
    const palette = generatePalette(200, 5);
    expect(palette).toHaveLength(5);
    expect(palette[0]).toContain('hsl(');
  });
});
