// WebXR — VR/AR session management, controller input, hit testing.

export type XRMode = 'inline' | 'immersive-vr' | 'immersive-ar';

export interface XRSession {
  mode: XRMode;
  isSupported: boolean;
  referenceSpace?: XRReferenceSpace;
}

export interface XRInputSource {
  handedness: 'left' | 'right' | 'none';
  targetRayMode: 'tracked-pointer' | 'gaze' | 'screen';
  gamepad?: Gamepad;
}

// Check if WebXR is supported
export function isXRSupported(): boolean {
  return typeof navigator !== 'undefined' && 'xr' in navigator;
}

// Check if specific mode is supported
export async function isXRModeSupported(mode: XRMode): Promise<boolean> {
  if (!isXRSupported()) return false;
  try {
    return await (navigator as any).xr.isSessionSupported(mode);
  } catch {
    return false;
  }
}

// Request XR session
export async function requestXRSession(mode: XRMode): Promise<XRSession | null> {
  if (!isXRSupported()) return null;
  if (!(await isXRModeSupported(mode))) return null;

  try {
    const session = await (navigator as any).xr.requestSession(mode, {
      optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking'],
    });
    return { mode, isSupported: true, referenceSpace: undefined };
  } catch {
    return null;
  }
}

// Parse controller input
export function parseXRInput(sources: XRInputSource[]): { left?: XRInputSource; right?: XRInputSource; gaze?: XRInputSource } {
  const result: { left?: XRInputSource; right?: XRInputSource; gaze?: XRInputSource } = {};
  for (const source of sources) {
    if (source.handedness === 'left') result.left = source;
    if (source.handedness === 'right') result.right = source;
    if (source.targetRayMode === 'gaze') result.gaze = source;
  }
  return result;
}

// Gamepad button mapping for VR controllers
export interface ControllerButton {
  index: number;
  pressed: boolean;
  touched: boolean;
  value: number;
}

export function getControllerButtons(gamepad: Gamepad): { trigger: ControllerButton; grip: ControllerButton; thumbstick: { x: number; y: number } } {
  return {
    trigger: {
      index: 0,
      pressed: gamepad.buttons[0]?.pressed ?? false,
      touched: gamepad.buttons[0]?.touched ?? false,
      value: gamepad.buttons[0]?.value ?? 0,
    },
    grip: {
      index: 1,
      pressed: gamepad.buttons[1]?.pressed ?? false,
      touched: gamepad.buttons[1]?.touched ?? false,
      value: gamepad.buttons[1]?.value ?? 0,
    },
    thumbstick: {
      x: gamepad.axes[2] ?? 0,
      y: gamepad.axes[3] ?? 0,
    },
  };
}

// AR hit test result
export interface HitTestResult {
  position: { x: number; y: number; z: number };
  normal: { x: number; y: number; z: number };
  distance: number;
}

// Check if hit test is supported
export function isHitTestSupported(): boolean {
  if (!isXRSupported()) return false;
  // In real implementation: session.enabledFeatures.includes('hit-test')
  return true; // assume supported if WebXR exists
}

// Fallback for non-XR devices
export function getFallbackMode(supported: boolean): XRMode {
  return supported ? 'immersive-vr' : 'inline';
}

// Session lifecycle
export class XRSessionManager {
  private session: XRSession | null = null;
  private listeners: ((session: XRSession | null) => void)[] = [];

  async enter(mode: XRMode): Promise<boolean> {
    const session = await requestXRSession(mode);
    if (session) {
      this.session = session;
      this.notify();
      return true;
    }
    return false;
  }

  exit() {
    this.session = null;
    this.notify();
  }

  get current(): XRSession | null { return this.session; }
  get isActive(): boolean { return this.session !== null; }

  onChange(listener: (session: XRSession | null) => void) {
    this.listeners.push(listener);
  }

  private notify() {
    this.listeners.forEach(l => l(this.session));
  }
}
