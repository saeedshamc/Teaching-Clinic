import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  createTransition, transitionStart, transitionUpdate, fadeOpacity,
  wipePosition, slideOffset, zoomScale, TransitionManager,
  TRANSITION_PRESETS, createSceneLoader, sceneLoaderStart, sceneLoaderProgress,
  sceneLoaderDone, sceneLoaderError,
} from './transition';

describe('page transitions', () => {
  beforeEach(() => { vi.useFakeTimers(); });
  afterEach(() => { vi.useRealTimers(); });

  it('creates transition state', () => {
    const t = createTransition('fade', 500);
    expect(t.type).toBe('fade');
    expect(t.duration).toBe(500);
    expect(t.active).toBe(false);
  });

  it('transition start sets active', () => {
    const t = createTransition();
    transitionStart(t, 'out');
    expect(t.active).toBe(true);
    expect(t.direction).toBe('out');
    expect(t.progress).toBe(0);
  });

  it('transition update progresses', () => {
    const t = createTransition('fade', 1000);
    transitionStart(t, 'out');
    transitionUpdate(t, 500);
    expect(t.progress).toBeCloseTo(0.5);
    transitionUpdate(t, 500);
    expect(t.progress).toBe(1);
    expect(t.active).toBe(false);
  });

  it('fade opacity correct', () => {
    const t = createTransition('fade', 1000);
    transitionStart(t, 'out');
    transitionUpdate(t, 500);
    expect(fadeOpacity(t)).toBeCloseTo(0.5);
  });

  it('wipe position progresses', () => {
    const t = createTransition('wipe', 1000);
    transitionStart(t, 'out');
    transitionUpdate(t, 500);
    expect(wipePosition(t)).toBeCloseTo(0.5);
  });

  it('slide offset moves', () => {
    const t = createTransition('slide', 1000);
    transitionStart(t, 'out');
    transitionUpdate(t, 500);
    expect(slideOffset(t, 'left')).toBeCloseTo(50);
  });

  it('zoom scale changes', () => {
    const t = createTransition('zoom', 1000);
    transitionStart(t, 'out');
    transitionUpdate(t, 500);
    expect(zoomScale(t)).toBeCloseTo(0.75);
  });

  it('TransitionManager navigates', () => {
    const m = new TransitionManager();
    expect(m.current).toBe('scene1');
    m.navigate('scene2', 'fade', 1000);
    expect(m.pending).toBe('scene2');
    // Update through outro (progress reaches 1 → swap + intro starts)
    m.update(1100);
    expect(m.current).toBe('scene2');
    expect(m.pending).toBeNull();
  });

  it('TransitionManager cycles states', () => {
    const m = new TransitionManager();
    m.navigate('scene2', 'fade', 1000);
    const state1 = m.update(500);
    expect(state1).toBe('outro');
    const state2 = m.update(600); // crosses midpoint
    expect(state2).toBe('swap');
    const state3 = m.update(500);
    expect(state3).toBe('intro');
  });

  it('transition presets exist', () => {
    expect(TRANSITION_PRESETS.quick.type).toBe('fade');
    expect(TRANSITION_PRESETS.dramatic.type).toBe('zoom');
    expect(TRANSITION_PRESETS.wipe.duration).toBe(600);
  });

  it('scene loader lifecycle', () => {
    const l = createSceneLoader();
    expect(l.state).toBe('idle');
    sceneLoaderStart(l);
    expect(l.state).toBe('loading');
    sceneLoaderProgress(l, 0.5);
    expect(l.progress).toBe(0.5);
    sceneLoaderDone(l);
    expect(l.state).toBe('ready');
    sceneLoaderError(l, 'failed');
    expect(l.state).toBe('error');
    expect(l.error).toBe('failed');
  });
});
