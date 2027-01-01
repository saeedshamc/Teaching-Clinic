
// AnimationMixer concepts — skeletal and morph-target animation.
// Three.js AnimationMixer blends AnimationClips on objects.

// AnimationClip: collection of tracks (keyframe animations).
interface Keyframe { time: number; value: number }
interface Track {
  name: string;        // e.g. "position.x", "rotation.y", "morphTargetInfluences[0]"
  keyframes: Keyframe[];
  interpolation: 'linear' | 'step' | 'cubic';
}
interface AnimationClip {
  name: string;
  duration: number;
  tracks: Track[];
}

// Find keyframe value at time t using interpolation.
export function sampleTrack(track: Track, time: number): number {
  const kfs = track.keyframes;
  if (kfs.length === 0) return 0;
  if (time <= kfs[0].time) return kfs[0].value;
  if (time >= kfs[kfs.length - 1].time) return kfs[kfs.length - 1].value;

  for (let i = 0; i < kfs.length - 1; i++) {
    const a = kfs[i], b = kfs[i + 1];
    if (time >= a.time && time <= b.time) {
      const t = (time - a.time) / (b.time - a.time);
      switch (track.interpolation) {
        case 'step': return a.value;
        case 'cubic': return a.value + (b.value - a.value) * (t * t * (3 - 2 * t)); // smoothstep
        default: return a.value + (b.value - a.value) * t; // linear
      }
    }
  }
  return kfs[kfs.length - 1].value;
}

// AnimationMixer: plays clips on a root object.
export class AnimationMixer {
  private actions = new Map<string, { clip: AnimationClip; time: number; playing: boolean; loop: boolean; weight: number }>();
  private root: Record<string, number> = {};

  addClip(clip: AnimationClip) {
    this.actions.set(clip.name, { clip, time: 0, playing: false, loop: true, weight: 1 });
  }

  play(name: string) {
    const a = this.actions.get(name);
    if (a) { a.playing = true; a.time = 0; }
  }

  stop(name: string) {
    const a = this.actions.get(name);
    if (a) a.playing = false;
  }

  setWeight(name: string, w: number) {
    const a = this.actions.get(name);
    if (a) a.weight = Math.max(0, Math.min(1, w));
  }

  update(dt: number) {
    for (const [, a] of this.actions) {
      if (!a.playing) continue;
      a.time += dt;
      if (a.time > a.clip.duration) {
        if (a.loop) a.time = a.time % a.clip.duration;
        else { a.time = a.clip.duration; a.playing = false; }
      }
      // Sample all tracks and write to root
      for (const track of a.clip.tracks) {
        const v = sampleTrack(track, a.time) * a.weight;
        this.root[track.name] = (this.root[track.name] ?? 0) + v;
      }
    }
  }

  getValue(trackName: string): number {
    return this.root[trackName] ?? 0;
  }
}

// Crossfade between two actions.
function crossfade(mixer: AnimationMixer, from: string, to: string, duration: number) {
  // Simplified: linear weight interpolation over duration
  mixer.setWeight(from, 0);
  mixer.setWeight(to, 1);
  mixer.play(to);
}

// Morph target influence calculator.
export function morphInfluence(clip: AnimationClip, time: number, index: number): number {
  const track = clip.tracks.find((t) => t.name === `morphTargetInfluences[${index}]`);
  return track ? sampleTrack(track, time) : 0;
}

// Clip duration from last keyframe.
export function clipDuration(clip: AnimationClip): number {
  let max = 0;
  for (const track of clip.tracks) {
    for (const kf of track.keyframes) {
      if (kf.time > max) max = kf.time;
    }
  }
  return max;
}
