# جلسهٔ ۹۱ — Animation Mixer

## اهداف

- AnimationMixer برای skeletal animation.
- AnimationClip و tracks.
- Morph target animation.
- Crossfade و blending.

## پیش‌نیاز

جلسهٔ ۹۰ (r3f-testing), جلسهٔ ۸۴ (r3f-performance-patterns), جلسهٔ ۱۲ (interpolation-easing)

## مدت

۱٫۵ ساعت

## تئوری

### Animation System در Three.js

Three.js از سیستم keyframe-based animation استفاده می‌کند:

- **AnimationClip**: مجموعه‌ای از tracks (keyframe animations)
- **AnimationMixer**: player که clipها را روی object پخش می‌کند
- **AnimationAction**: کنترل یک clip (play, stop, weight, time)

### ساختار AnimationClip

```ts
interface AnimationClip {
  name: string;
  duration: number;      // ثانیه
  tracks: AnimationTrack[];
}

interface AnimationTrack {
  name: string;         // "position.x", "rotation.y", "morphTargetInfluences[0]"
  times: number[];      // keyframe times
  values: number[];     // keyframe values
  interpolation: 'linear' | 'cubic' | 'step';
}
```

### استفاده در Three.js

```tsx
import { useGLTF, useAnimations } from '@react-three/drei';

function AnimatedModel() {
  const { scene, animations } = useGLTF('/model.glb');
  const { actions, mixer } = useAnimations(animations, scene);

  useEffect(() => {
    actions.walk.play();
  }, []);

  return <primitive object={scene} />;
}
```

### Track Types

| Track Name | Target | Example |
|---|---|---|
| `position.x/y/z` | Object position | `position.x` |
| `rotation.x/y/z` | Euler rotation | `rotation.y` |
| `quaternion.x/y/z/w` | Quaternion rotation | `quaternion.w` |
| `scale.x/y/z` | Object scale | `scale.x` |
| `morphTargetInfluences[i]` | Morph target | `morphTargetInfluences[0]` |

### Crossfade Between Animations

```tsx
// Crossfade from walk to run
function playRun() {
  const walkAction = actions.walk;
  const runAction = actions.run;

  walkAction.fadeOut(0.3);
  runAction.reset().fadeIn(0.3).play();
}
```

### Morph Targets

```tsx
// Morph target animation (facial expressions, blendshapes)
const clip = new THREE.AnimationClip('talk', 1, [
  new THREE.NumberKeyframeTrack('morphTargetInfluences[0]', [0, 0.5, 1], [0, 1, 0]),
]);

mixer.clipAction(clip).play();
```

### Animation Blending

```tsx
// Blend two animations
const action1 = mixer.clipAction(clip1);
const action2 = mixer.clipAction(clip2);

action1.play();
action2.play();
action1.setEffectiveWeight(0.7);
action2.setEffectiveWeight(0.3);
```

## کد مهم

```tsx
// Complete animation setup
function Character() {
  const { scene, animations } = useGLTF('/character.glb');
  const { actions, mixer } = useAnimations(animations, scene);
  const [current, setCurrent] = useState('idle');

  useEffect(() => {
    // Play idle by default
    actions.idle.play();
    return () => mixer.stopAllAction();
  }, [actions, mixer]);

  const playAnimation = (name: string) => {
    // Crossfade to new animation
    actions[current]?.fadeOut(0.3);
    actions[name]?.reset().fadeIn(0.3).play();
    setCurrent(name);
  };

  return (
    <>
      <primitive object={scene} />
      <button onClick={() => playAnimation('walk')}>Walk</button>
      <button onClick={() => playAnimation('run')}>Run</button>
      <button onClick={() => playAnimation('jump')}>Jump</button>
    </>
  );
}
```

## اشتباهات رایج

- ❌ Not calling `reset()` before `play()` → animation continues from old position.
- ❌ Not fading out old action → abrupt transition.
- ❌ Forgetting `mixer.stopAllAction()` on unmount → memory leak.
- ❌ Wrong track names → animation doesn't affect object.
- ❌ Not matching bone names → skeletal animation fails.

## Design Notes

- AnimationClip = keyframe data.
- AnimationMixer = playback engine.
- Action = control (play/pause/weight/time).
- Crossfade = smooth transitions.
- Morph targets = facial expressions.

## جمع‌بندی

- AnimationMixer = skeletal/morph animation.
- AnimationClip = keyframe tracks.
- Actions = playback control.
- Crossfade = smooth transitions.
- Morph targets = blendshapes.

## جلسهٔ بعد

جلسهٔ ۹۲ — Morph Targets ( facial animation).

## لینک‌ها

- جلسهٔ ۹۰ — r3f-testing
- جلسهٔ ۸۴ — r3f-performance-patterns
- جلسهٔ ۱۲ — interpolation-easing
- جلسهٔ ۵۴ — rigging-animation-basics
