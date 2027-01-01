import { describe, it, expect } from 'vitest';
import { validateMeshProps, normalizeScale, resolveVariant } from './components';

describe('reusable components', () => {
  it('validates props', () => {
    expect(validateMeshProps({ geometry: 'box', color: '#ff0000' })).toEqual([]);
    expect(validateMeshProps({ geometry: 'box', color: 'bad' }).length).toBeGreaterThan(0);
  });
  it('normalizes scale', () => {
    expect(normalizeScale(3)).toEqual([3, 3, 3]);
  });
  it('resolves variant', () => {
    const r = resolveVariant({ geometry: 'box', color: '#000' }, 'primary');
    expect(r.color).toBe('#3b82f6');
  });
});
