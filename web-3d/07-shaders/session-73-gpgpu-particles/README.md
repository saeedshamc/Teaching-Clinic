# جلسهٔ ۷۳ — GPGPU Particles با Data Textures

## اهداف

- GPU-based particle simulation.
- Data textures برای particle state.
- Ping-pong buffers برای update.
- Thousands of particles efficiently.

## پیش‌نیاز

جلسهٔ ۳۹ (render-targets), جلسهٔ ۶۳ (glsl-fundamentals), جلسهٔ ۳۷ (particles-points)

## مدت

۲ ساعت

## تئوری

### GPGPU Concept

GPU particles = simulation runs on GPU, not CPU:

```
CPU: Initialize data texture
GPU: Update positions/velocities in fragment shader
GPU: Render particles in vertex shader
```

### Data Texture Format

Each particle = row of pixels in texture:

| Channel | Data |
|---|---|
| R | Position X |
| G | Position Y |
| B | Position Z |
| A | Velocity X |
| Next pixel | Velocity Y, Z, Life |
| Next pixel | Size, Color RGB |
| Next pixel | Seed, unused |

### Ping-Pong Buffers

```ts
// Two render targets
const readTarget = new THREE.WebGLRenderTarget(width, height);
const writeTarget = new THREE.WebGLRenderTarget(width, height);

// Each frame: read from readTarget, write to writeTarget, swap
renderer.setRenderTarget(writeTarget);
renderer.render(simulationScene, simulationCamera);
// Swap
const temp = readTarget;
readTarget = writeTarget;
writeTarget = temp;
```

### Simulation Shader

```glsl
// Vertex shader — reads particle data, updates physics
attribute vec2 aUV; // Position in data texture
uniform sampler2D uDataTexture;
uniform float uDeltaTime;

void main() {
  // Read particle data
  vec4 data = texture2D(uDataTexture, aUV);
  vec3 position = data.xyz;
  vec3 velocity = data.www; // Next pixel
  
  // Update physics
  velocity.y -= 9.8 * uDeltaTime; // Gravity
  position += velocity * uDeltaTime;
  
  // Write back (via render target)
  gl_FragColor = vec4(position, velocity.x);
}
```

### Render Shader

```glsl
// Vertex shader — positions particles for rendering
attribute vec2 aUV;
uniform sampler2D uDataTexture;

void main() {
  vec4 data = texture2D(uDataTexture, aUV);
  vec3 position = data.xyz;
  
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = 10.0;
}

// Fragment shader — circular sprite
void main() {
  vec2 coord = gl_PointCoord - 0.5;
  float dist = length(coord);
  if (dist > 0.5) discard;
  gl_FragColor = vec4(1.0, 0.5, 0.0, 1.0 - dist * 2.0);
}
```

## کد مهم

```ts
// Calculate texture size
const { width, height } = getTextureSize(10000);

// Initialize particle data
const data = initializeParticleData(10000);

// Create data texture
const texture = new THREE.DataTexture(data, width, height, THREE.RGBAFormat, THREE.FloatType);
texture.needsUpdate = true;
```

## اشتباهات رایج

- ❌ Wrong texture format → data corruption.
- ❌ Not swapping buffers → simulation doesn't update.
- ❌ Too many particles → texture size limits.
- ❌ CPU-GPU sync → performance bottleneck.

## Design Notes

- GPGPU = massive particle counts.
- Data texture = particle state storage.
- Ping-pong = read/write separation.
- FloatType = precision for positions.
- Update in fragment shader = parallel processing.

## جمع‌بندی

- GPGPU = GPU-side simulation.
- Data textures = particle state.
- Ping-pong buffers = update mechanism.
- Thousands of particles = efficient.
- Complex for simple effects — use CPU particles for < 1000.

## جلسهٔ بعد

جلسهٔ ۷۴ — Shader Debugging.

## لینک‌ها

- جلسهٔ ۳۹ — render-targets-clipping
- جلسهٔ ۳۷ — particles-points
- جلسهٔ ۶۳ — glsl-fundamentals
