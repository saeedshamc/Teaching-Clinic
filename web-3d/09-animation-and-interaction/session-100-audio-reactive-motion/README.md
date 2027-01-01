# جلسهٔ ۱۰۰ — Audio-Reactive Motion

## اهداف

- Web Audio API برای frequency analysis.
- FFT bands و beat detection.
- Audio-driven animations.
- Spectrum visualizations.

## پیش‌نیاز

جلسهٔ ۹۹ (page-transitions), جلسهٔ ۹۷ (pointer-touch-interaction), جلسهٔ ۷۳ (gpgpu-particles)

## مدت

۱٫۵ ساعت

## تئوری

### چرا Audio-Reactive؟

Audio-reactive visuals = موسیقی را "می‌بینید". Bass، mid، treble هر کدام روی بخش متفاوتی از scene اثر می‌گذارند — مثل یک visualizer حرفه‌ای.

### Web Audio API Setup

```ts
const audioCtx = new AudioContext();
const analyser = audioCtx.createAnalyser();
analyser.fftSize = 2048;

const source = audioCtx.createMediaElementSource(audioElement);
source.connect(analyser);
analyser.connect(audioCtx.destination);
```

### Frequency Bands

```ts
function extractBands(spectrum: number[], sampleRate: number, fftSize: number) {
  return {
    bass: bandAverage(spectrum, sampleRate, fftSize, 20, 250),
    lowMid: bandAverage(spectrum, sampleRate, fftSize, 250, 500),
    mid: bandAverage(spectrum, sampleRate, fftSize, 500, 2000),
    highMid: bandAverage(spectrum, sampleRate, fftSize, 2000, 4000),
    treble: bandAverage(spectrum, sampleRate, fftSize, 4000, 20000),
  };
}
```

### Beat Detection

```ts
class BeatDetector {
  private history: number[] = [];
  private threshold = 1.3;

  detect(bass: number, dt: number) {
    const avg = this.history.reduce((a, b) => a + b, 0) / this.history.length;
    this.history.push(bass);
    if (this.history.length > 43) this.history.shift();

    const isBeat = bass > avg * this.threshold && bass > 0.1;
    return { beat: isBeat, strength: bass / (avg || 1) };
  }
}
```

### Audio-Reactive Parameters

```ts
// Map audio bands to visual parameters
function mapAudioToVisuals(state: AudioState) {
  return {
    scale: audioToParameter(state.bands.bass, 1, 1.5, 2),      // bass → scale
    rotation: audioToParameter(state.bands.mid, 0, Math.PI * 2, 0.5), // mid → rotation
    emissive: audioToParameter(state.volume, 0, 1, 1.5),       // volume → glow
    positionY: audioToParameter(state.bands.treble, 0, 2, 1),  // treble → height
  };
}
```

### Smoothing

```ts
class AudioSmoother {
  private values: Record<string, number> = {};

  smooth(key: string, target: number, factor = 0.1): number {
    const current = this.values[key] ?? target;
    const smoothed = current + (target - current) * factor;
    this.values[key] = smoothed;
    return smoothed;
  }
}
```

### Spectrum Visualization

```ts
function frequencyToColor(freq: number, maxFreq = 20000): [number, number, number] {
  const t = Math.max(0, Math.min(1, freq / maxFreq));
  if (t < 0.5) {
    const u = t * 2;
    return [1 - u, u, 0]; // red → green
  }
  const u = (t - 0.5) * 2;
  return [0, 1 - u, u]; // green → blue
}
```

## کد مهم

```tsx
// Complete audio-reactive scene
function AudioReactiveScene() {
  const meshRef = useRef<Mesh>(null);
  const audioState = useRef(createAudioState());
  const beatDetector = useRef(new BeatDetector());
  const smoother = useRef(new AudioSmoother());
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArray = useRef<Uint8Array | null>(null);

  useEffect(() => {
    // Setup audio analysis
    const audioCtx = new AudioContext();
    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 2048;
    analyserRef.current = analyser;
    dataArray.current = new Uint8Array(analyser.frequencyBinCount);

    // Connect audio source (e.g., audio element, microphone)
    // source.connect(analyser);
    // analyser.connect(audioCtx.destination);
  }, []);

  useFrame((state, delta) => {
    if (!analyserRef.current || !dataArray.current) return;

    // Get frequency data
    analyserRef.current.getByteFrequencyData(dataArray.current);
    const spectrum = Array.from(dataArray.current).map(v => v / 255);

    // Extract bands
    const bands = extractBands(spectrum);
    const volume = overallVolume(bands);

    // Beat detection
    const beat = beatDetector.current.detect(bands.bass, delta);

    // Update state
    audioState.current.bands = bands;
    audioState.current.volume = volume;
    audioState.current.beat = beat.beat;
    audioState.current.beatStrength = beat.strength;
    audioState.current.spectrum = spectrum;

    // Apply to visuals
    const visuals = mapAudioToVisuals(audioState.current);
    if (meshRef.current) {
      const smoothScale = smoother.current.smooth('scale', visuals.scale, 0.1);
      meshRef.current.scale.setScalar(smoothScale);
      meshRef.current.rotation.y = visuals.rotation;
      meshRef.current.position.y = visuals.positionY;
    }
  });

  return <mesh ref={meshRef}><boxGeometry /><meshStandardMaterial /></mesh>;
}
```

## اشتباهات رایج

- ❌ Not smoothing → jittery visuals.
- ❌ Not handling audio context resume → silent on mobile.
- ❌ Too many FFT bins → performance.
- ❌ Not normalizing values → inconsistent across tracks.
- ❌ Ignoring beat cooldown → false positives.

## Design Notes

- Bass = impact/scale.
- Mid = rhythm/rotation.
- Treble = detail/height.
- Beat = pulse/glow.
- Smoothing = butter-smooth.

## جمع‌بندی

- Web Audio API = frequency analysis.
- Bands = bass/mid/treble.
- Beat detection = pulse.
- Smoothing = smooth visuals.
- Mapping = audio → parameters.

## جلسهٔ بعد

فاز ۸ — Physics + WebGPU + Legacy/Alternatives.

## لینک‌ها

- جلسهٔ ۹۹ — page-transitions
- جلسهٔ ۹۷ — pointer-touch-interaction
- جلسهٔ ۷۳ — gpgpu-particles
- جلسهٔ ۸۴ — r3f-performance-patterns
