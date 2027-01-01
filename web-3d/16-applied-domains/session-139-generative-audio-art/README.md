# جلسهٔ ۱۳۹ — Generative & Audio-Reactive Art

## اهداف

- Audio analysis (FFT → frequency bands).
- Audio-reactive visuals.
- Generative art با seeded random.
- Flow fields و particles.
- Color palette generation.

## پیش‌نیاز

جلسهٔ ۱۳۸ (maps-terrain)

## مدت

۱ ساعت

## تئوری

### Audio Analysis

```ts
// Web Audio API → AnalyserNode → FFT data
const analyser = audioContext.createAnalyser();
analyser.fftSize = 2048;
const frequencyData = new Uint8Array(analyser.frequencyBinCount);
analyser.getByteFrequencyData(frequencyData);
```

### Frequency Bands

```
Bass: 20-250 Hz → kick, bass → scale/intensity
Mid: 250-2000 Hz → vocals, synth → rotation
Treble: 2000+ Hz → hi-hats → color/detail
```

### Audio-Reactive Visuals

```ts
const params = audioToVisuals(audioData);
// params.scale = 1 + bass * 0.5 → pulse on beat
// params.rotation = mid * π → groove
// params.colorHue = treble * 360 → sparkle
```

### Generative Art

```ts
// Seeded random = reproducible
const rand = seededRandom(42);
// Same seed = same art every time
```

### Flow Fields

```ts
// Particles move along noise field
particles = flowField(particles, time, noiseFn);
// → organic, flowing motion
```

## کد مهم

```ts
// Audio → visuals
const visuals = audioToVisuals(audioData);
mesh.scale.setScalar(visuals.scale);
mesh.rotation.y = visuals.rotation;
material.color.setHSL(visuals.colorHue / 360, 0.8, 0.5);

// Particle burst on bass
particles = particleBurst(particles, audioData, 10);
```

## اشتباهات رایج

- ❌ FFT بدون normalization → inconsistent.
- ❌ Too many particles → performance.
- ❌ No throttling → audio analysis every frame.
- ❌ Static seed → boring.
- ❌ No fallback for no audio → broken.

## Design Notes

- Beat = visual pulse.
- Frequency = color/intensity.
- Flow field = organic motion.
- Seeded = reproducible art.
- Performance = particle pooling.

## جمع‌بندی

- Audio → FFT → bands.
- Bands → visual params.
- Generative = seeded random.
- Flow field = particle motion.
- Palette = HSL generation.

## جلسهٔ بعد

جلسهٔ ۱۴۰ — 3D E-commerce.

## لینک‌ها

- جلسهٔ ۱۳۸ — maps-terrain
- جلسهٔ ۱۴۰ — 3d-ecommerce
- جلسهٔ ۱۳۹ — این جلسه
