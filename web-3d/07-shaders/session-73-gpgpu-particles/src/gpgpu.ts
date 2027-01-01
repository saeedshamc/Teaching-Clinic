/** GPGPU particles with data textures. */

/** Data texture format for particle state. */
export const PARTICLE_DATA_FORMAT = {
  position: { offset: 0, size: 3 }, // xyz
  velocity: { offset: 3, size: 3 }, // xyz
  life: { offset: 6, size: 1 }, // remaining life
  size: { offset: 7, size: 1 }, // particle size
  color: { offset: 8, size: 3 }, // rgb
  seed: { offset: 11, size: 1 }, // random seed
  // Total: 12 floats per particle
};

/** Particle simulation shader — updates positions. */
export const SIMULATION_VERTEX = `
  attribute vec2 aUV; // Position in data texture
  uniform sampler2D uDataTexture;
  uniform float uDeltaTime;
  uniform float uTime;
  uniform vec3 uBounds;
  varying vec3 vPosition;
  varying vec4 vColor;
  varying float vLife;

  void main() {
    // Read particle data from texture
    vec4 data1 = texture2D(uDataTexture, aUV);
    vec4 data2 = texture2D(uDataTexture, aUV + vec2(1.0 / 64.0, 0.0));
    vec4 data3 = texture2D(uDataTexture, aUV + vec2(2.0 / 64.0, 0.0));
    vec4 data4 = texture2D(uDataTexture, aUV + vec2(3.0 / 64.0, 0.0));

    vec3 position = data1.xyz;
    vec3 velocity = data2.xyz;
    float life = data3.x;
    float size = data3.y;
    vec3 color = data4.xyz;
    float seed = data4.w;

    // Update physics
    velocity.y -= 9.8 * uDeltaTime; // Gravity
    position += velocity * uDeltaTime;

    // Wrap around bounds
    position = mod(position + uBounds, uBounds * 2.0) - uBounds;

    // Decrease life
    life -= uDeltaTime;
    if (life < 0.0) {
      // Respawn
      position = vec3(0.0);
      velocity = vec3(0.0, 1.0, 0.0);
      life = 5.0 + seed;
    }

    vPosition = position;
    vColor = vec4(color, life / 5.0);
    vLife = life;

    // Point size
    gl_PointSize = size * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/** Render shader — displays particles. */
export const RENDER_VERTEX = `
  attribute vec2 aUV;
  uniform sampler2D uDataTexture;
  varying vec3 vPosition;
  varying vec4 vColor;
  varying float vLife;

  void main() {
    // Same data reading as simulation
    vec4 data1 = texture2D(uDataTexture, aUV);
    vec4 data2 = texture2D(uDataTexture, aUV + vec2(1.0 / 64.0, 0.0));
    vec4 data3 = texture2D(uDataTexture, aUV + vec2(2.0 / 64.0, 0.0));
    vec4 data4 = texture2D(uDataTexture, aUV + vec2(3.0 / 64.0, 0.0));

    vPosition = data1.xyz;
    vColor = vec4(data4.xyz, data3.x / 5.0);
    vLife = data3.x;

    gl_PointSize = data3.y * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(data1.xyz, 1.0);
  }
`;

export const RENDER_FRAGMENT = `
  varying vec4 vColor;
  varying float vLife;

  void main() {
    // Circular point sprite
    vec2 coord = gl_PointCoord - 0.5;
    float dist = length(coord);
    if (dist > 0.5) discard;

    // Soft edge
    float alpha = smoothstep(0.5, 0.0, dist);
    gl_FragColor = vec4(vColor.rgb, vColor.a * alpha);
  }
`;

/** Particle system configuration. */
export interface ParticleConfig {
  count: number;
  bounds: [number, number, number];
  gravity: number;
  lifeMin: number;
  lifeMax: number;
  sizeMin: number;
  sizeMax: number;
}

/** Default particle config. */
export const DEFAULT_PARTICLE_CONFIG: ParticleConfig = {
  count: 10000,
  bounds: [10, 10, 10],
  gravity: 9.8,
  lifeMin: 2,
  lifeMax: 8,
  sizeMin: 0.1,
  sizeMax: 0.5,
};

/** Calculate texture size for particle count. */
export function getTextureSize(count: number): { width: number; height: number } {
  // Find smallest power of 2 that fits count
  let size = 1;
  while (size * size < count) size *= 2;
  return { width: size, height: size };
}

/** Initialize particle data texture. */
export function initializeParticleData(count: number): Float32Array {
  const { width, height } = getTextureSize(count);
  const data = new Float32Array(width * height * 4); // RGBA

  for (let i = 0; i < count; i++) {
    const idx = i * 4;
    // Position (random in bounds)
    data[idx] = (Math.random() - 0.5) * 20;
    data[idx + 1] = Math.random() * 10;
    data[idx + 2] = (Math.random() - 0.5) * 20;
    // Velocity
    data[idx + 3] = (Math.random() - 0.5) * 2;
    // Life
    data[idx + 4] = Math.random() * 5;
    // Size
    data[idx + 5] = 0.1 + Math.random() * 0.4;
    // Color (random hue)
    const hue = Math.random();
    data[idx + 6] = hue;
    data[idx + 7] = 1.0;
    // Seed
    data[idx + 8] = Math.random();
  }

  return data;
}
