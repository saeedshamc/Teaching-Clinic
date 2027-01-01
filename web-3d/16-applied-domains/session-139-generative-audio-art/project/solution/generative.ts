// Generative & Audio-Reactive Art — procedural generation, audio analysis,
// reactive visuals.

// Audio analysis — frequency bands
export interface AudioData {
  frequency: number[]; // FFT bins
  waveform: number[];  // time domain
  volume: number;      // 0-1
}

export interface AudioBands {
  bass: number;    // 20-250 Hz
  mid: number;     // 250-2000 Hz
  treble: number;  // 2000-20000 Hz
}

// Extract frequency bands from FFT data
export function extractBands(frequency: number[], sampleRate = 44100): AudioBands {
  const nyquist = sampleRate / 2;
  const binSize = nyquist / frequency.length;

  const bassEnd = Math.floor(250 / binSize);
  const midEnd = Math.floor(2000 / binSize);

  const bass = average(frequency.slice(0, bassEnd));
  const mid = average(frequency.slice(bassEnd, midEnd));
  const treble = average(frequency.slice(midEnd));

  return { bass, mid, treble };
}

function average(arr: number[]): number {
  if (arr.length === 0) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

// Normalize audio data to 0-1
export function normalizeAudio(data: number[]): number[] {
  const max = Math.max(...data.map(Math.abs), 1);
  return data.map(v => v / max);
}

// Map audio to visual parameters
export interface VisualParams {
  scale: number;
  rotation: number;
  colorHue: number;
  intensity: number;
  distortion: number;
}

export function audioToVisuals(audio: AudioData): VisualParams {
  const bands = extractBands(audio.frequency);
  return {
    scale: 1 + bands.bass * 0.5,
    rotation: bands.mid * Math.PI,
    colorHue: bands.treble * 360,
    intensity: audio.volume,
    distortion: bands.bass * 0.3,
  };
}

// Generative art — seeded random
export function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Flow field — particle movement
export interface Particle {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  life: number;
}

export function flowField(particles: Particle[], time: number, noiseFn: (x: number, y: number, z: number, t: number) => number): Particle[] {
  return particles.map(p => {
    const angle = noiseFn(p.x * 0.01, p.y * 0.01, p.z * 0.01, time) * Math.PI * 2;
    const speed = 0.1;
    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed;
    const vz = (noiseFn(p.z * 0.01, p.x * 0.01, time, 0) - 0.5) * speed;
    return {
      ...p,
      vx, vy, vz,
      x: p.x + vx,
      y: p.y + vy,
      z: p.z + vz,
      life: Math.max(0, p.life - 0.001),
    };
  });
}

// Audio-reactive particle burst
export function particleBurst(
  particles: Particle[],
  audio: AudioData,
  count: number,
): Particle[] {
  const bands = extractBands(audio.frequency);
  const newParticles: Particle[] = [];
  const rand = seededRandom(Date.now());

  for (let i = 0; i < count * bands.bass; i++) {
    newParticles.push({
      x: 0, y: 0, z: 0,
      vx: (rand() - 0.5) * bands.bass * 10,
      vy: (rand() - 0.5) * bands.bass * 10,
      vz: (rand() - 0.5) * bands.bass * 10,
      life: 1,
    });
  }

  return [...particles, ...newParticles];
}

// Color palette generator
export function generatePalette(baseHue: number, count: number): string[] {
  const colors: string[] = [];
  for (let i = 0; i < count; i++) {
    const hue = (baseHue + (i / count) * 60) % 360;
    const sat = 70 + Math.random() * 30;
    const light = 40 + Math.random() * 20;
    colors.push(`hsl(${hue}, ${sat}%, ${light}%)`);
  }
  return colors;
}
