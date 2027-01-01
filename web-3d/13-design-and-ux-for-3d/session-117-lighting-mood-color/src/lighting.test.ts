import { describe, it, expect } from 'vitest';
import {
  THREE_POINT_LIGHTING, MOOD_PRESETS, colorTempToRGB,
  COLOR_GRADES, LIGHT_RECOMMENDATIONS, SHADOW_PRESETS, analyzeMood,
} from './lighting';

describe('lighting, mood & color', () => {
  it('three-point lighting has key/fill/rim', () => {
    expect(THREE_POINT_LIGHTING.key).toBeDefined();
    expect(THREE_POINT_LIGHTING.fill).toBeDefined();
    expect(THREE_POINT_LIGHTING.rim).toBeDefined();
    expect(THREE_POINT_LIGHTING.key.intensity).toBeGreaterThan(THREE_POINT_LIGHTING.fill.intensity);
  });

  it('mood presets cover emotional range', () => {
    expect(MOOD_PRESETS.length).toBeGreaterThanOrEqual(4);
    const names = MOOD_PRESETS.map(m => m.name);
    expect(names).toContain('Dramatic');
    expect(names).toContain('Warm & Cozy');
    expect(names).toContain('Cool & Tech');
  });

  it('dramatic preset has high contrast', () => {
    const dramatic = MOOD_PRESETS.find(m => m.name === 'Dramatic')!;
    const analysis = analyzeMood(dramatic);
    expect(analysis.contrastRatio).toBeGreaterThan(5);
  });

  it('warm preset has warm color temp', () => {
    const warm = MOOD_PRESETS.find(m => m.name === 'Warm & Cozy')!;
    expect(warm.colorTemp).toBe('warm');
    const rgb = colorTempToRGB('warm');
    expect(rgb[0]).toBeGreaterThan(rgb[2]); // more red than blue
  });

  it('cool preset has cool color temp', () => {
    const rgb = colorTempToRGB('cool');
    expect(rgb[2]).toBeGreaterThan(rgb[0]); // more blue than red
  });

  it('color grades include neutral', () => {
    const neutral = COLOR_GRADES.find(g => g.exposure === 1 && g.contrast === 1 && g.saturation === 1);
    expect(neutral).toBeDefined();
  });

  it('color grades include cinematic', () => {
    const cinematic = COLOR_GRADES.find(g => g.contrast > 1.1);
    expect(cinematic).toBeDefined();
  });

  it('light recommendations cover scenarios', () => {
    expect(LIGHT_RECOMMENDATIONS.length).toBeGreaterThanOrEqual(4);
    const product = LIGHT_RECOMMENDATIONS.find(l => l.scenario.includes('Product'));
    expect(product?.lights).toContain('key');
  });

  it('shadow presets scale correctly', () => {
    expect(SHADOW_PRESETS.low.mapSize).toBeLessThan(SHADOW_PRESETS.medium.mapSize);
    expect(SHADOW_PRESETS.medium.mapSize).toBeLessThan(SHADOW_PRESETS.high.mapSize);
  });

  it('mystical preset has fog', () => {
    const mystical = MOOD_PRESETS.find(m => m.name === 'Mystical')!;
    expect(mystical.fogColor).toBeDefined();
    expect(mystical.fogDensity).toBeGreaterThan(0);
  });
});
