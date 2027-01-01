import { describe, it, expect } from 'vitest';
import {
  SPLINE_FEATURES, SPLINE_EXPORTS, SPLINE_VS_CODE,
  SPLINE_USE_CASES, SPLINE_REACT_INTEGRATION,
  OTHER_NOCODE_TOOLS, shouldUseSpline,
} from './nocode';

describe('spline & no-code tools', () => {
  it('spline features are defined', () => {
    expect(SPLINE_FEATURES.name).toBe('Spline');
    expect(SPLINE_FEATURES.type).toContain('no-code');
    expect(SPLINE_FEATURES.output).toContain('React component');
  });

  it('spline exports cover all formats', () => {
    const formats = SPLINE_EXPORTS.map(e => e.format);
    expect(formats).toContain('React Component');
    expect(formats).toContain('Vanilla JS');
    expect(formats).toContain('iframe');
  });

  it('react export has component code', () => {
    const react = SPLINE_EXPORTS.find(e => e.format === 'React Component');
    expect(react?.code).toContain('import Scene');
    expect(react?.code).toContain('<Scene />');
  });

  it('comparison covers key aspects', () => {
    const aspects = SPLINE_VS_CODE.map(c => c.aspect);
    expect(aspects).toContain('Learning curve');
    expect(aspects).toContain('Customization');
    expect(aspects).toContain('Performance');
    expect(aspects).toContain('Cost');
  });

  it('spline has lower learning curve', () => {
    const curve = SPLINE_VS_CODE.find(c => c.aspect === 'Learning curve');
    expect(curve?.spline).toContain('Low');
    expect(curve?.code).toContain('High');
  });

  it('code has better customization', () => {
    const custom = SPLINE_VS_CODE.find(c => c.aspect === 'Customization');
    expect(custom?.code).toContain('Unlimited');
  });

  it('use cases cover both sides', () => {
    expect(SPLINE_USE_CASES.some(u => u.useSpline)).toBe(true);
    expect(SPLINE_USE_CASES.some(u => !u.useSpline)).toBe(true);
  });

  it('spline recommended for marketing', () => {
    const marketing = SPLINE_USE_CASES.find(u => u.scenario.includes('Marketing'));
    expect(marketing?.useSpline).toBe(true);
  });

  it('spline not recommended for games', () => {
    const game = SPLINE_USE_CASES.find(u => u.scenario.includes('game'));
    expect(game?.useSpline).toBe(false);
    expect(game?.alternative).toContain('Three.js');
  });

  it('react integration code is valid', () => {
    expect(SPLINE_REACT_INTEGRATION).toContain('import Scene');
    expect(SPLINE_REACT_INTEGRATION).toContain('@splinetool/runtime');
  });

  it('other no-code tools are listed', () => {
    const names = OTHER_NOCODE_TOOLS.map(t => t.name);
    expect(names).toContain('Spline');
    expect(names).toContain('model-viewer');
    expect(names).toContain('Three.js Editor');
  });

  it('shouldUseSpline decision works', () => {
    expect(shouldUseSpline('marketing landing page').use).toBe(true);
    expect(shouldUseSpline('complex game mechanics').use).toBe(false);
    expect(shouldUseSpline('custom shaders').use).toBe(false);
    expect(shouldUseSpline('quick client demo').use).toBe(true);
  });
});
