import { describe, it, expect } from 'vitest';
import { AnimationMixer, sampleTrack, morphInfluence, clipDuration } from './mixer';

describe('animation mixer', () => {
  it('samples tracks', () => {
    const t = { name: 'x', keyframes: [{ time: 0, value: 0 }, { time: 1, value: 10 }], interpolation: 'linear' as const };
    expect(sampleTrack(t, 0.5)).toBe(5);
  });
  it('mixer plays', () => {
    const m = new AnimationMixer();
    m.addClip({ name: 'c', duration: 1, tracks: [{ name: 'x', keyframes: [{ time: 0, value: 0 }, { time: 1, value: 10 }], interpolation: 'linear' }] });
    m.play('c');
    m.update(0.5);
    expect(m.getValue('x')).toBeCloseTo(5);
  });
  it('morph influence', () => {
    const clip = { name: 'm', duration: 1, tracks: [{ name: 'morphTargetInfluences[0]', keyframes: [{ time: 0, value: 0 }, { time: 1, value: 1 }], interpolation: 'linear' as const }] };
    expect(morphInfluence(clip, 0.5, 0)).toBeCloseTo(0.5);
  });
  it('clip duration', () => {
    const clip = { name: 'd', duration: 0, tracks: [{ name: 'x', keyframes: [{ time: 0, value: 0 }, { time: 3, value: 1 }], interpolation: 'linear' as const }] };
    expect(clipDuration(clip)).toBe(3);
  });
});
