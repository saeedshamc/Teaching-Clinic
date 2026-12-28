import * as THREE from "three";

/** Particle system helpers — GPU-efficient particles. */

export interface ParticleConfig {
  count: number;
  size: number;
  color: THREE.Color | number;
  bounds?: { x: number; y: number; z: number };
  velocity?: { x: number; y: number; z: number };
  lifetime?: number;
  texture?: THREE.Texture;
}

/** Create a particle system using THREE.Points. */
export function createParticleSystem(config: ParticleConfig): {
  points: THREE.Points;
  update: (delta: number) => void;
  dispose: () => void;
} {
  const { count, size, color, bounds = { x: 20, y: 10, z: 20 }, velocity = { x: 0, y: -2, z: 0 } } = config;

  // Positions
  const positions = new Float32Array(count * 3);
  const velocities = new Float32Array(count * 3);
  const lifetimes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * bounds.x;
    positions[i * 3 + 1] = Math.random() * bounds.y;
    positions[i * 3 + 2] = (Math.random() - 0.5) * bounds.z;

    velocities[i * 3] = (Math.random() - 0.5) * velocity.x;
    velocities[i * 3 + 1] = velocity.y * (0.5 + Math.random());
    velocities[i * 3 + 2] = (Math.random() - 0.5) * velocity.z;

    lifetimes[i] = Math.random() * (config.lifetime ?? 5);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  // Colors per particle
  const colors = new Float32Array(count * 3);
  const baseColor = color instanceof THREE.Color ? color : new THREE.Color(color);
  for (let i = 0; i < count; i++) {
    const variation = 0.7 + Math.random() * 0.3;
    colors[i * 3] = baseColor.r * variation;
    colors[i * 3 + 1] = baseColor.g * variation;
    colors[i * 3 + 2] = baseColor.b * variation;
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    map: config.texture,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false; // particles can be anywhere

  const maxLifetime = config.lifetime ?? 5;

  function update(delta: number): void {
    const pos = geometry.attributes.position.array as Float32Array;
    const col = geometry.attributes.color.array as Float32Array;

    for (let i = 0; i < count; i++) {
      lifetimes[i] -= delta;
      if (lifetimes[i] <= 0) {
        // Respawn
        lifetimes[i] = maxLifetime * (0.5 + Math.random());
        pos[i * 3] = (Math.random() - 0.5) * bounds.x;
        pos[i * 3 + 1] = bounds.y;
        pos[i * 3 + 2] = (Math.random() - 0.5) * bounds.z;
        velocities[i * 3 + 1] = velocity.y * (0.5 + Math.random());
      }

      // Update position
      pos[i * 3] += velocities[i * 3] * delta;
      pos[i * 3 + 1] += velocities[i * 3 + 1] * delta;
      pos[i * 3 + 2] += velocities[i * 3 + 2] * delta;

      // Fade based on lifetime
      const lifeRatio = lifetimes[i] / maxLifetime;
      col[i * 3] *= 0.99;
      col[i * 3 + 1] *= 0.99;
      col[i * 3 + 2] *= 0.99;
    }

    geometry.attributes.position.needsUpdate = true;
    geometry.attributes.color.needsUpdate = true;
  }

  function dispose(): void {
    geometry.dispose();
    material.dispose();
  }

  return { points, update, dispose };
}

/** Create a points cloud from positions. */
export function createPointsCloud(
  positions: Float32Array,
  config: { size?: number; color?: number | THREE.Color; texture?: THREE.Texture }
): THREE.Points {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    size: config.size ?? 0.1,
    color: config.color ?? 0xffffff,
    map: config.texture,
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  return points;
}

/** Particle emitter — spawn particles at a point. */
export class ParticleEmitter {
  private particles: { position: THREE.Vector3; velocity: THREE.Vector3; life: number }[] = [];
  private maxParticles: number;
  private spawnRate: number;
  private accumulator = 0;

  constructor(maxParticles = 1000, spawnRate = 100) {
    this.maxParticles = maxParticles;
    this.spawnRate = spawnRate;
  }

  emit(origin: THREE.Vector3, direction: THREE.Vector3, count = 1): void {
    for (let i = 0; i < count; i++) {
      if (this.particles.length >= this.maxParticles) break;
      const spread = 0.5;
      this.particles.push({
        position: origin.clone(),
        velocity: direction.clone().add(
          new THREE.Vector3(
            (Math.random() - 0.5) * spread,
            (Math.random() - 0.5) * spread,
            (Math.random() - 0.5) * spread
          )
        ),
        life: 1.0,
      });
    }
  }

  update(delta: number): { position: THREE.Vector3; life: number }[] {
    this.accumulator += delta * this.spawnRate;
    const toSpawn = Math.floor(this.accumulator);
    this.accumulator -= toSpawn;

    // Update existing
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.position.addScaledVector(p.velocity, delta);
      p.life -= delta;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }

    return this.particles.map(p => ({ position: p.position, life: p.life }));
  }

  get count(): number {
    return this.particles.length;
  }
}

/** Snow particle effect — falling snowflakes. */
export function createSnowEffect(count = 1000, area = 50): THREE.Points {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * area;
    positions[i * 3 + 1] = Math.random() * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * area;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.15,
    transparent: true,
    opacity: 0.8,
    map: typeof document !== "undefined" ? createCircleTexture() : null,
    depthWrite: false,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;

  // Animate falling
  const velocities = new Float32Array(count);
  for (let i = 0; i < count; i++) velocities[i] = 0.5 + Math.random() * 1.5;

  points.userData.update = (delta: number) => {
    const pos = geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] -= velocities[i] * delta;
      pos[i * 3] += Math.sin(pos[i * 3 + 1] * 0.1 + i) * delta * 0.5; // sway
      if (pos[i * 3 + 1] < 0) {
        pos[i * 3 + 1] = 20;
        pos[i * 3] = (Math.random() - 0.5) * area;
        pos[i * 3 + 2] = (Math.random() - 0.5) * area;
      }
    }
    geometry.attributes.position.needsUpdate = true;
  };

  return points;
}

/** Create a simple circle texture for particles. */
function createCircleTexture(): THREE.Texture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.5, "rgba(255,255,255,0.5)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}
