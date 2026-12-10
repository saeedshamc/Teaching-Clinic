export interface Track {
  id: number;
  title: string;
  artist: string;
  duration: number; // seconds
  notes: number[]; // frequencies for synth melody
}

export const tracks: Track[] = [
  { id: 1, title: "صبح روشن", artist: "AI Composer", duration: 30, notes: [261, 329, 392, 523, 392, 329, 261, 329] },
  { id: 2, title: "شب آرام", artist: "AI Composer", duration: 30, notes: [220, 261, 293, 349, 293, 261, 220, 196] },
  { id: 3, title: "انرژی", artist: "AI Composer", duration: 30, notes: [440, 523, 659, 880, 659, 523, 440, 523] },
];
