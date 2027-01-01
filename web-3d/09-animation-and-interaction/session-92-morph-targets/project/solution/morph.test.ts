import { describe, it, expect } from 'vitest';
import {
  createMorphMesh, setMorphInfluence, deformedVertex, lerpInfluence,
  applyExpression, serializeInfluences, deserializeInfluences, EXPRESSIONS,
} from './morph';

describe('morph targets', () => {
  it('creates morph mesh', () => {
    const m = createMorphMesh('face', 4, ['smile', 'blink']);
    expect(m.targets).toHaveLength(2);
    expect(m.influences).toEqual([0, 0]);
  });

  it('sets and clamps influence', () => {
    const m = createMorphMesh('face', 4, ['smile']);
    expect(setMorphInfluence(m, 'smile', 0.7)).toBe(true);
    expect(m.influences[0]).toBeCloseTo(0.7);
    setMorphInfluence(m, 'smile', 5);
    expect(m.influences[0]).toBe(1);
    setMorphInfluence(m, 'smile', -1);
    expect(m.influences[0]).toBe(0);
    expect(setMorphInfluence(m, 'nope', 1)).toBe(false);
  });

  it('computes deformed vertex', () => {
    const m = createMorphMesh('face', 1, ['smile']);
    m.baseVertices[0] = 0; m.baseVertices[1] = 0; m.baseVertices[2] = 0;
    // target delta for vertex 0: +1 on x
    m.targets[0].influences[0] = 1;
    setMorphInfluence(m, 'smile', 0.5);
    expect(deformedVertex(m, 0, 0)).toBeCloseTo(0.5);
    expect(deformedVertex(m, 0, 1)).toBe(0);
  });

  it('lerps influence toward target', () => {
    const m = createMorphMesh('face', 1, ['smile']);
    lerpInfluence(m, 'smile', 1, 0.5);
    expect(m.influences[0]).toBeCloseTo(0.5);
    lerpInfluence(m, 'smile', 1, 0.5);
    expect(m.influences[0]).toBeCloseTo(0.75);
  });

  it('applies expression presets', () => {
    const m = createMorphMesh('face', 1, ['mouthSmile', 'mouthFrown', 'browRaise']);
    expect(applyExpression(m, 'smile', 1)).toBe(true);
    expect(m.influences[0]).toBeCloseTo(1);   // mouthSmile
    expect(m.influences[1]).toBe(0);          // mouthFrown
    expect(applyExpression(m, 'nonexistent', 1)).toBe(false);
  });

  it('expression lerp converges', () => {
    const m = createMorphMesh('face', 1, ['mouthSmile']);
    for (let i = 0; i < 60; i++) applyExpression(m, 'smile', 0.1);
    expect(m.influences[0]).toBeGreaterThan(0.99);
  });

  it('serializes and deserializes influences', () => {
    const m = createMorphMesh('face', 1, ['a', 'b', 'c']);
    setMorphInfluence(m, 'a', 0.5);
    setMorphInfluence(m, 'c', 0.9);
    const data = serializeInfluences(m);
    expect(data).toEqual([0.5, 0, 0.9]);

    const m2 = createMorphMesh('face', 1, ['a', 'b', 'c']);
    deserializeInfluences(m2, data);
    expect(m2.influences).toEqual([0.5, 0, 0.9]);
  });

  it('clamps deserialized values', () => {
    const m = createMorphMesh('face', 1, ['a']);
    deserializeInfluences(m, [5, -2]);
    expect(m.influences[0]).toBe(1);
  });

  it('has standard expressions', () => {
    expect(EXPRESSIONS.smile.mouthSmile).toBe(1);
    expect(EXPRESSIONS.blink.eyeBlink).toBe(1);
    expect(EXPRESSIONS.neutral).toEqual({});
  });
});
