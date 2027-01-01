import { describe, it, expect, vi } from 'vitest';
import { isXRSupported, isXRModeSupported, requestXRSession, parseXRInput, getControllerButtons, isHitTestSupported, getFallbackMode, XRSessionManager } from './webxr.js';

describe('XR support', () => {
  it('returns false in Node environment', () => {
    expect(isXRSupported()).toBe(false);
  });
  it('returns false for mode support', async () => {
    expect(await isXRModeSupported('immersive-vr')).toBe(false);
  });
  it('returns null for session request', async () => {
    expect(await requestXRSession('immersive-vr')).toBeNull();
  });
});

describe('input parsing', () => {
  it('parses left and right controllers', () => {
    const sources = [
      { handedness: 'left', targetRayMode: 'tracked-pointer' },
      { handedness: 'right', targetRayMode: 'tracked-pointer' },
      { handedness: 'none', targetRayMode: 'gaze' },
    ] as any[];
    const result = parseXRInput(sources);
    expect(result.left).toBeDefined();
    expect(result.right).toBeDefined();
    expect(result.gaze).toBeDefined();
  });
});

describe('controller buttons', () => {
  it('maps gamepad buttons', () => {
    const gamepad = {
      buttons: [
        { pressed: true, touched: true, value: 1 },
        { pressed: false, touched: false, value: 0 },
      ],
      axes: [0, 0, 0.5, -0.3],
    } as unknown as Gamepad;
    const buttons = getControllerButtons(gamepad);
    expect(buttons.trigger.pressed).toBe(true);
    expect(buttons.grip.pressed).toBe(false);
    expect(buttons.thumbstick.x).toBe(0.5);
    expect(buttons.thumbstick.y).toBe(-0.3);
  });
});

describe('hit test', () => {
  it('returns false without XR', () => {
    expect(isHitTestSupported()).toBe(false);
  });
});

describe('fallback', () => {
  it('returns inline for no XR', () => {
    expect(getFallbackMode(false)).toBe('inline');
  });
  it('returns immersive-vr for XR', () => {
    expect(getFallbackMode(true)).toBe('immersive-vr');
  });
});

describe('session manager', () => {
  it('starts inactive', () => {
    const mgr = new XRSessionManager();
    expect(mgr.isActive).toBe(false);
    expect(mgr.current).toBeNull();
  });
  it('enter fails without XR', async () => {
    const mgr = new XRSessionManager();
    const result = await mgr.enter('immersive-vr');
    expect(result).toBe(false);
    expect(mgr.isActive).toBe(false);
  });
  it('exit clears session', () => {
    const mgr = new XRSessionManager();
    mgr.exit();
    expect(mgr.isActive).toBe(false);
  });
});
