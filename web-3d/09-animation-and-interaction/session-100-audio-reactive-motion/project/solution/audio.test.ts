import { describe, it, expect } from 'vitest';
import {
  createAudioState, binToFrequency, bandAverage, extractBands, overallVolume,
  BeatDetector, audioToParameter, AudioSmoother, mapAudioToVisuals, frequencyToColor,
} from './audio';

describe('audio reactive motion', () => {
  it('creates audio state', () => {
    const s = createAudioState();
    expect(s.volume).toBe(0);
    expect(s.beat).toBe(false);
    expect(s.bands.bass).toBe(0);
  });

  it('binToFrequency converts correctly', () => {
    // 44100 Hz sample rate, 2048 FFT size
    expect(binToFrequency(0, 44100, 2048)).toBe(0);
    expect(binToFrequency(1024, 44100, 2048)).toBeCloseTo(22050);
  });

  it('bandAverage averages bins in range', () => {
    const spectrum = new Array(2048).fill(0);
    spectrum[10] = 1; spectrum[11] = 1; spectrum[12] = 1;
    // 20-250 Hz range for 44100/2048
    const avg = bandAverage(spectrum, 44100, 2048, 20, 250);
    expect(avg).toBeGreaterThan(0);
  });

  it('extractBands returns all bands', () => {
    const spectrum = new Array(2048).fill(0.5);
    const bands = extractBands(spectrum, 44100, 2048);
    expect(bands.bass).toBeCloseTo(0.5);
    expect(bands.treble).toBeCloseTo(0.5);
    expect(bands.mid).toBeCloseTo(0.5);
  });

  it('overallVolume averages bands', () => {
    const bands = { bass: 1, lowMid: 1, mid: 1, highMid: 1, treble: 1 };
    expect(overallVolume(bands)).toBeCloseTo(1);
  });

  it('BeatDetector detects beats', () => {
    const bd = new BeatDetector();
    // Feed low bass values first to build history
    for (let i = 0; i < 50; i++) {
      bd.detect(0.1, 0.016);
    }
    // Sudden bass spike should trigger beat
    const result = bd.detect(0.5, 0.016);
    expect(result.beat).toBe(true);
    expect(result.strength).toBeGreaterThan(1);
  });

  it('BeatDetector has cooldown', () => {
    const bd = new BeatDetector();
    for (let i = 0; i < 50; i++) bd.detect(0.1, 0.016);
    const r1 = bd.detect(0.5, 0.016);
    expect(r1.beat).toBe(true);
    // Immediate next detection should be in cooldown
    const r2 = bd.detect(0.5, 0.016);
    expect(r2.beat).toBe(false);
  });

  it('audioToParameter maps range', () => {
    expect(audioToParameter(0, 0, 10)).toBe(0);
    expect(audioToParameter(1, 0, 10)).toBe(10);
    expect(audioToParameter(0.5, 0, 10)).toBe(5);
    expect(audioToParameter(0.5, 1, 3)).toBe(2);
  });

  it('AudioSmoother smooths values', () => {
    const s = new AudioSmoother();
    const v1 = s.smooth('test', 1, 0.1);
    expect(v1).toBeCloseTo(1);
    const v2 = s.smooth('test', 0, 0.1);
    expect(v2).toBeLessThan(1);
    expect(v2).toBeGreaterThan(0);
  });

  it('mapAudioToVisuals maps bands', () => {
    const state = createAudioState();
    state.bands.bass = 1;
    state.bands.mid = 0.5;
    state.volume = 0.8;
    const visuals = mapAudioToVisuals(state);
    expect(visuals.scale).toBeGreaterThan(1);
    expect(visuals.emissive).toBeGreaterThan(0);
  });

  it('frequencyToColor maps spectrum', () => {
    const low = frequencyToColor(100);
    const high = frequencyToColor(15000);
    expect(low[0]).toBeGreaterThan(low[2]); // low freq = more red
    expect(high[2]).toBeGreaterThan(high[0]); // high freq = more blue
  });
});
