# راه‌حل تمرین‌های جلسهٔ ۱۳۹

## ۱. Band extraction

```ts
const freq = new Array(100).fill(0.5);
extractBands(freq) // → { bass: ~0.5, mid: ~0.5, treble: ~0.5 }
```

## ۲. Audio normalization

```ts
normalizeAudio([-2,-1,0,1,2]) // → [-1,-0.5,0,0.5,1]
```

## ۳. Audio to visuals

```ts
const audio = { frequency: new Array(100).fill(0.5), waveform: [], volume: 0.8 };
audioToVisuals(audio) // → { scale: >1, rotation: >0, colorHue: >0, intensity: 0.8 }
```

## ۴. Seeded random

```ts
const r1 = seededRandom(42);
const r2 = seededRandom(42);
r1() === r2(); // deterministic
```

## ۵. Flow field

```ts
const particles = [{x:0,y:0,z:0,vx:0,vy:0,vz:0,life:1}];
const result = flowField(particles, 0, () => 0.5);
result[0].x !== 0; // moved
result[0].life < 1; // decayed
```

## ۶. Particle burst

```ts
const audio = { frequency: new Array(100).fill(0.8), waveform: [], volume: 1 };
particleBurst([], audio, 10).length > 0;
```

## ۷. Audio-reactive shader

```glsl
uniform float uBass;
void main() {
  vec3 pos = position;
  pos.y += sin(pos.x * 10.0 + uTime) * uBass * 0.5;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
```

## ۸. Generative gallery

```ts
function generateArt(seed: number) {
  const rand = seededRandom(seed);
  const particles = Array.from({length: 1000}, () => ({
    x: rand() * 100, y: rand() * 100, z: rand() * 100,
    vx: 0, vy: 0, vz: 0, life: 1,
  }));
  return particles;
}
```
