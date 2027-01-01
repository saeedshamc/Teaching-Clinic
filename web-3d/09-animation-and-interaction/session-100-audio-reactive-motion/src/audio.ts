// Audio-reactive visuals — analyze audio and drive animations.

// FFT bin data (simplified frequency bands).
export interface AudioBands {
  bass: number;      // 20-250 Hz
  lowMid: number;    // 250-500 Hz
  mid: number;       // 500-2000 Hz
  highMid: number;   // 2000-4000 Hz
  treble: number;    // 4000-20000 Hz
}

export interface AudioState {
  bands: AudioBands;
  volume: number;      // overall loudness 0..1
  beat: boolean;       // beat detection
  beatStrength: number;
  spectrum: number[];  // raw FFT bins
}

export function createAudioState(): AudioState {
  return {
    bands: { bass: 0, lowMid: 0, mid: 0, highMid: 0, treble: 0 },
    volume: 0,
    beat: false,
    beatStrength: 0,
    spectrum: [],
  };
}

// Map FFT bin index to frequency (Hz).
export function binToFrequency(bin: number, sampleRate: number, fftSize: number): number {
  return (bin * sampleRate) / fftSize;
}

// Average FFT bins in a frequency range.
export function bandAverage(spectrum: number[], sampleRate: number, fftSize: number, lowFreq: number, highFreq: number): number {
  const lowBin = Math.floor((lowFreq * fftSize) / sampleRate);
  const highBin = Math.ceil((highFreq * fftSize) / sampleRate);
  let sum = 0;
  let count = 0;
  for (let i = lowBin; i < Math.min(highBin, spectrum.length); i++) {
    sum += spectrum[i];
    count++;
  }
  return count > 0 ? sum / count : 0;
}

// Extract bands from spectrum.
export function extractBands(spectrum: number[], sampleRate = 44100, fftSize = 2048): AudioBands {
  return {
    bass: bandAverage(spectrum, sampleRate, fftSize, 20, 250),
    lowMid: bandAverage(spectrum, sampleRate, fftSize, 250, 500),
    mid: bandAverage(spectrum, sampleRate, fftSize, 500, 2000),
    highMid: bandAverage(spectrum, sampleRate, fftSize, 2000, 4000),
    treble: bandAverage(spectrum, sampleRate, fftSize, 4000, 20000),
  };
}

// Overall volume = average of all bands.
export function overallVolume(bands: AudioBands): number {
  return (bands.bass + bands.lowMid + bands.mid + bands.highMid + bands.treble) / 5;
}

// Beat detection: compare bass energy to moving average.
export class BeatDetector {
  private history: number[] = [];
  private readonly windowSize = 43; // ~0.5s at 60fps
  private threshold = 1.3; // bass must be 30% above average
  private cooldown = 0;

  detect(bass: number, dt: number): { beat: boolean; strength: number } {
    if (this.cooldown > 0) {
      this.cooldown -= dt;
      return { beat: false, strength: 0 };
    }

    const avg = this.history.length > 0
      ? this.history.reduce((a, b) => a + b, 0) / this.history.length
      : 0;

    this.history.push(bass);
    if (this.history.length > this.windowSize) this.history.shift();

    const isBeat = bass > avg * this.threshold && bass > 0.1;
    if (isBeat) {
      this.cooldown = 0.15; // 150ms cooldown
      return { beat: true, strength: bass / (avg || 1) };
    }
    return { beat: false, strength: 0 };
  }
}

// Audio-reactive parameter mapping.
export function audioToParameter(bandValue: number, min: number, max: number, sensitivity = 1): number {
  const clamped = Math.max(0, Math.min(1, bandValue * sensitivity));
  return min + (max - min) * clamped;
}

// Smooth audio values (avoid jitter).
export class AudioSmoother {
  private values: Record<string, number> = {};

  smooth(key: string, target: number, factor = 0.1): number {
    const current = this.values[key] ?? target;
    const smoothed = current + (target - current) * factor;
    this.values[key] = smoothed;
    return smoothed;
  }

  reset() { this.values = {}; }
}

// Visual parameter mapping for common effects.
export function mapAudioToVisuals(state: AudioState): {
  scale: number;
  rotation: number;
  emissive: number;
  positionY: number;
} {
  return {
    scale: audioToParameter(state.bands.bass, 1, 1.5, 2),
    rotation: audioToParameter(state.bands.mid, 0, Math.PI * 2, 0.5),
    emissive: audioToParameter(state.volume, 0, 1, 1.5),
    positionY: audioToParameter(state.bands.treble, 0, 2, 1),
  };
}

// Frequency to color mapping (hue sweep: red → green → blue).
export function frequencyToColor(freq: number, maxFreq = 20000): [number, number, number] {
  const t = Math.max(0, Math.min(1, freq / maxFreq));
  // Piecewise: [0,0.5] red→green, [0.5,1] green→blue
  if (t < 0.5) {
    const u = t * 2;
    return [1 - u, u, 0];
  }
  const u = (t - 0.5) * 2;
  return [0, 1 - u, u];
}
