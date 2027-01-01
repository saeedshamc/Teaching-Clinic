// Capstone: WebXR Game — VR/AR game loop, controllers, scoring, environments.

export interface XRGameConfig {
  title: string;
  description: string;
  targetFPS: number;
  maxPlayers: number;
  sessionType: 'immersive-vr' | 'immersive-ar' | 'inline';
  requiredFeatures: string[];
  optionalFeatures: string[];
}

export interface XRControllerState {
  handedness: 'left' | 'right';
  position: { x: number; y: number; z: number };
  rotation: { x: number; y: number; z: number; w: number };
  buttons: Record<string, boolean>;
  axes: number[];
}

export interface XRGameEntity {
  id: string;
  type: 'player' | 'enemy' | 'pickup' | 'projectile' | 'environment';
  position: { x: number; y: number; z: number };
  rotation: { x: number; y: number; z: number };
  velocity: { x: number; y: number; z: number };
  health: number;
  score: number;
  active: boolean;
}

export interface XRScore {
  playerId: string;
  score: number;
  kills: number;
  deaths: number;
  time: number;
}

// Initialize XR session
export function createXRSession(config: XRGameConfig): {
  config: XRGameConfig;
  state: 'idle' | 'starting' | 'running' | 'paused' | 'ended';
  score: XRScore;
} {
  return {
    config,
    state: 'idle',
    score: { playerId: 'player-1', score: 0, kills: 0, deaths: 0, time: 0 },
  };
}

export function startXRSession(session: ReturnType<typeof createXRSession>): typeof session {
  return { ...session, state: 'running' };
}

export function pauseXRSession(session: ReturnType<typeof createXRSession>): typeof session {
  return { ...session, state: session.state === 'running' ? 'paused' : session.state };
}

export function endXRSession(session: ReturnType<typeof createXRSession>): typeof session {
  return { ...session, state: 'ended' };
}

// Update controller input
export function updateControllerInput(
  controllers: XRControllerState[],
  gameEntities: XRGameEntity[]
): XRGameEntity[] {
  const updated = [...gameEntities];

  controllers.forEach(controller => {
    const player = updated.find(e => e.type === 'player' && e.active);
    if (!player) return;

    // Movement from thumbstick
    const moveX = controller.axes[2] || 0;
    const moveY = controller.axes[3] || 0;
    const speed = 5;
    player.velocity.x = moveX * speed;
    player.velocity.z = moveY * speed;

    // Shooting on trigger
    if (controller.buttons['trigger']) {
      const projectile: XRGameEntity = {
        id: `proj-${Date.now()}`,
        type: 'projectile',
        position: { ...player.position },
        rotation: { x: 0, y: 0, z: 0 },
        velocity: { x: controller.position.x, y: 0, z: controller.position.z },
        health: 1,
        score: 0,
        active: true,
      };
      updated.push(projectile);
    }
  });

  return updated;
}

// Update game entities
export function updateGameEntities(
  entities: XRGameEntity[],
  dt: number
): XRGameEntity[] {
  return entities.map(entity => {
    if (!entity.active) return entity;

    const updated = { ...entity };
    updated.position.x += updated.velocity.x * dt;
    updated.position.y += updated.velocity.y * dt;
    updated.position.z += updated.velocity.z * dt;

    // Gravity for projectiles
    if (entity.type === 'projectile') {
      updated.velocity.y -= 9.8 * dt;
    }

    // Deactivate if out of bounds
    if (Math.abs(updated.position.x) > 50 || Math.abs(updated.position.z) > 50) {
      updated.active = false;
    }

    return updated;
  });
}

// Collision detection
export function checkCollisions(entities: XRGameEntity[]): {
  collisions: { entityA: string; entityB: string; type: string }[];
  updated: XRGameEntity[];
} {
  const collisions: { entityA: string; entityB: string; type: string }[] = [];
  const updated = entities.map(e => ({ ...e }));

  for (let i = 0; i < updated.length; i++) {
    for (let j = i + 1; j < updated.length; j++) {
      const a = updated[i];
      const b = updated[j];
      if (!a.active || !b.active) continue;

      const dx = a.position.x - b.position.x;
      const dy = a.position.y - b.position.y;
      const dz = a.position.z - b.position.z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

      if (dist < 1) { // collision radius
        collisions.push({ entityA: a.id, entityB: b.id, type: `${a.type}-${b.type}` });

        // Handle projectile hitting enemy
        if (a.type === 'projectile' && b.type === 'enemy') {
          b.health -= 1;
          a.active = false;
          if (b.health <= 0) {
            b.active = false;
            // Add score
          }
        } else if (b.type === 'projectile' && a.type === 'enemy') {
          a.health -= 1;
          b.active = false;
          if (a.health <= 0) {
            a.active = false;
          }
        }
      }
    }
  }

  return { collisions, updated };
}

// Update score
export function updateScore(score: XRScore, event: { type: 'kill' | 'death' | 'pickup' | 'time'; value?: number }): XRScore {
  const updated = { ...score };
  switch (event.type) {
    case 'kill':
      updated.kills += 1;
      updated.score += event.value || 100;
      break;
    case 'death':
      updated.deaths += 1;
      updated.score = Math.max(0, updated.score - 50);
      break;
    case 'pickup':
      updated.score += event.value || 10;
      break;
    case 'time':
      updated.time += event.value || 1;
      break;
  }
  return updated;
}

// Spawn entities
export function spawnEntity(
  type: XRGameEntity['type'],
  position: { x: number; y: number; z: number },
  config?: Partial<XRGameEntity>
): XRGameEntity {
  const defaults: XRGameEntity = {
    id: `${type}-${Math.random().toString(36).substr(2, 9)}`,
    type,
    position,
    rotation: { x: 0, y: 0, z: 0 },
    velocity: { x: 0, y: 0, z: 0 },
    health: type === 'enemy' ? 3 : type === 'player' ? 100 : 1,
    score: 0,
    active: true,
  };
  return { ...defaults, ...config };
}

// Check game over
export function isGameOver(session: ReturnType<typeof createXRSession>): boolean {
  return session.state === 'ended' || session.score.deaths >= 3;
}
