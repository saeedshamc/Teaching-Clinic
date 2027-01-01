import { describe, it, expect } from 'vitest';

// Component library patterns for reusable 3D components.

// Props contract for a configurable mesh component.
interface MeshProps {
  geometry: 'box' | 'sphere' | 'cylinder' | 'torus' | 'cone';
  color: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  wireframe?: boolean;
  metalness?: number;
  roughness?: number;
}

const GEOMETRY_ARGS: Record<MeshProps['geometry'], [number, number?]> = {
  box: [1, 1, 1],
  sphere: [0.5, 32, 32],
  cylinder: [0.5, 0.5, 1, 32],
  torus: [0.5, 0.2, 16, 32],
  cone: [0.5, 1, 32],
};

// Validate props before rendering.
export function validateMeshProps(p: MeshProps): string[] {
  const errors: string[] = [];
  if (!GEOMETRY_ARGS[p.geometry]) errors.push(`unknown geometry: ${p.geometry}`);
  if (!/^#[0-9a-fA-F]{6}$/.test(p.color)) errors.push(`invalid color: ${p.color}`);
  if (p.metalness !== undefined && (p.metalness < 0 || p.metalness > 1)) errors.push('metalness out of range');
  if (p.roughness !== undefined && (p.roughness < 0 || p.roughness > 1)) errors.push('roughness out of range');
  return errors;
}

// Normalize scale to tuple.
export function normalizeScale(s?: number | [number, number, number]): [number, number, number] {
  if (s === undefined) return [1, 1, 1];
  if (typeof s === 'number') return [s, s, s];
  return s;
}

// Variant system: preset configurations.
interface Variant { name: string; defaults: Partial<MeshProps> }
const VARIANTS: Record<string, Variant> = {
  primary: { name: 'primary', defaults: { color: '#3b82f6', metalness: 0.8, roughness: 0.2 } },
  secondary: { name: 'secondary', defaults: { color: '#64748b', metalness: 0.5, roughness: 0.5 } },
  accent: { name: 'accent', defaults: { color: '#f59e0b', metalness: 0.9, roughness: 0.1 } },
};

export function resolveVariant(base: MeshProps, variantName?: string): MeshProps {
  if (!variantName || !VARIANTS[variantName]) return base;
  return { ...base, ...VARIANTS[variantName].defaults };
}

// Compound component pattern: parent provides context, children consume.
interface SceneContext { theme: 'light' | 'dark'; quality: 'low' | 'high' }
function createContext(defaults: SceneContext) {
  let current = defaults;
  return {
    get: () => current,
    set: (patch: Partial<SceneContext>) => { current = { ...current, ...patch }; },
  };
}

// Slot pattern: named slots for composition.
interface SlotMap { header?: unknown; body?: unknown; footer?: unknown }
function fillSlots<T extends SlotMap>(slots: T, content: Partial<SlotMap>): T {
  return { ...slots, ...content } as T;
}

describe('reusable 3d components', () => {
  it('validates mesh props', () => {
    expect(validateMeshProps({ geometry: 'box', color: '#ff0000' })).toEqual([]);
    expect(validateMeshProps({ geometry: 'box', color: 'red' })).toContain('invalid color: red');
    expect(validateMeshProps({ geometry: 'nope' as any, color: '#fff' })).toContain('unknown geometry: nope');
    expect(validateMeshProps({ geometry: 'box', color: '#fff', metalness: 2 })).toContain('metalness out of range');
  });

  it('normalizes scale', () => {
    expect(normalizeScale(2)).toEqual([2, 2, 2]);
    expect(normalizeScale([1, 2, 3])).toEqual([1, 2, 3]);
    expect(normalizeScale()).toEqual([1, 1, 1]);
  });

  it('resolves variants with override precedence', () => {
    const base: MeshProps = { geometry: 'box', color: '#000000' };
    const resolved = resolveVariant(base, 'primary');
    expect(resolved.color).toBe('#3b82f6');
    expect(resolved.geometry).toBe('box'); // preserved
    const custom = resolveVariant({ ...base, color: '#123456' }, 'accent');
    expect(custom.color).toBe('#f59e0b'); // variant overrides
  });

  it('variant system is extensible', () => {
    VARIANTS['custom'] = { name: 'custom', defaults: { color: '#00ff00' } };
    const r = resolveVariant({ geometry: 'sphere', color: '#000' }, 'custom');
    expect(r.color).toBe('#00ff00');
  });

  it('context pattern works', () => {
    const ctx = createContext({ theme: 'light', quality: 'low' });
    expect(ctx.get().theme).toBe('light');
    ctx.set({ quality: 'high' });
    expect(ctx.get()).toEqual({ theme: 'light', quality: 'high' });
  });

  it('slot pattern fills named slots', () => {
    const slots: SlotMap = { header: 'H' };
    const filled = fillSlots(slots, { body: 'B', footer: 'F' });
    expect(filled).toEqual({ header: 'H', body: 'B', footer: 'F' });
  });
});
