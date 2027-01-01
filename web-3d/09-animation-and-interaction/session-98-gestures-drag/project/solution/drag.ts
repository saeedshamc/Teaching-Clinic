// Drag & gesture controls — OrbitControls advanced, drag-to-move, constraints.

export interface DragState {
  active: boolean;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  deltaX: number;
  deltaY: number;
  constraint: 'none' | 'x' | 'y' | 'plane' | 'sphere';
}

export function createDragState(): DragState {
  return {
    active: false, startX: 0, startY: 0, currentX: 0, currentY: 0,
    deltaX: 0, deltaY: 0, constraint: 'none',
  };
}

export function dragStart(state: DragState, x: number, y: number) {
  state.active = true;
  state.startX = x; state.startY = y;
  state.currentX = x; state.currentY = y;
  state.deltaX = 0; state.deltaY = 0;
}

export function dragMove(state: DragState, x: number, y: number) {
  if (!state.active) return;
  state.currentX = x; state.currentY = y;
  state.deltaX = x - state.startX;
  state.deltaY = y - state.startY;
}

export function dragEnd(state: DragState) {
  state.active = false;
}

// Apply constraint to drag delta.
export function applyConstraint(state: DragState): { x: number; y: number; z: number } {
  let dx = state.deltaX;
  let dy = state.deltaY;
  switch (state.constraint) {
    case 'x': dy = 0; break;
    case 'y': dx = 0; break;
    case 'plane': break; // both
    case 'sphere': {
      // Convert to spherical: limit to unit sphere
      const len = Math.hypot(dx, dy);
      if (len > 100) { dx = (dx / len) * 100; dy = (dy / len) * 100; }
      break;
    }
    default: break;
  }
  return { x: dx, y: dy, z: 0 };
}

// Rotate object based on drag (arcball-style).
export function dragRotate(
  startRot: { x: number; y: number },
  state: DragState,
  sensitivity = 0.005
): { x: number; y: number } {
  return {
    x: startRot.x + state.deltaY * sensitivity,
    y: startRot.y + state.deltaX * sensitivity,
  };
}

// Zoom based on wheel/pinch.
export function dragZoom(current: number, delta: number, min = 1, max = 20): number {
  return Math.max(min, Math.min(max, current + delta));
}

// Snap to grid.
export function snapToGrid(value: number, gridSize: number): number {
  return Math.round(value / gridSize) * gridSize;
}

// Inertia/momentum for drag release.
export class DragInertia {
  private velocityX = 0;
  private velocityY = 0;
  private lastX = 0;
  private lastY = 0;
  private lastT = 0;
  private damping = 0.95;

  update(x: number, y: number) {
    const now = performance.now();
    const dt = now - this.lastT;
    if (dt > 0) {
      this.velocityX = (x - this.lastX) / dt;
      this.velocityY = (y - this.lastY) / dt;
    }
    this.lastX = x; this.lastY = y; this.lastT = now;
  }

  applyInertia(dt: number): { x: number; y: number } {
    const dx = this.velocityX * dt * 16; // scale to frame
    const dy = this.velocityY * dt * 16;
    this.velocityX *= this.damping;
    this.velocityY *= this.damping;
    return { x: dx, y: dy };
  }

  get isMoving() { return Math.abs(this.velocityX) > 0.001 || Math.abs(this.velocityY) > 0.001; }
  stop() { this.velocityX = 0; this.velocityY = 0; }
}

// Raycast drag: move object on a plane.
export function dragOnPlane(
  startPoint: { x: number; y: number; z: number },
  dragDelta: { x: number; y: number },
  camera: { position: [number, number, number]; direction: [number, number, number] },
  planeNormal: { x: number; y: number; z: number } = { x: 0, y: 1, z: 0 }
): { x: number; y: number; z: number } {
  // Simplified: move along camera's right and up vectors projected onto plane
  // In real implementation, use raycaster.intersectPlane
  const scale = 0.01; // pixels to world units
  return {
    x: startPoint.x + dragDelta.x * scale,
    y: startPoint.y,
    z: startPoint.z + dragDelta.y * scale,
  };
}

// OrbitControls state (simplified).
export interface OrbitState {
  theta: number;   // azimuth
  phi: number;     // polar
  radius: number;
  target: { x: number; y: number; z: number };
}

export function createOrbitState(): OrbitState {
  return { theta: 0, phi: Math.PI / 4, radius: 5, target: { x: 0, y: 0, z: 0 } };
}

export function orbitUpdate(state: OrbitState, deltaTheta: number, deltaPhi: number, deltaRadius: number) {
  state.theta += deltaTheta;
  state.phi = Math.max(0.1, Math.min(Math.PI - 0.1, state.phi + deltaPhi));
  state.radius = Math.max(1, Math.min(50, state.radius + deltaRadius));
}

export function orbitPosition(state: OrbitState): { x: number; y: number; z: number } {
  const x = state.target.x + state.radius * Math.sin(state.phi) * Math.cos(state.theta);
  const y = state.target.y + state.radius * Math.cos(state.phi);
  const z = state.target.z + state.radius * Math.sin(state.phi) * Math.sin(state.theta);
  return { x, y, z };
}
