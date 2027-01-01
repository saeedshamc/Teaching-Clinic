# راه‌حل تمرین‌های جلسهٔ ۹۱

## ۱. Basic mixer

```tsx
const { scene, animations } = useGLTF('/model.glb');
const { actions, mixer } = useAnimations(animations, scene);
useEffect(() => { actions.idle.play(); }, []);
```

## ۲. Track sampling

```ts
const track = new THREE.NumberKeyframeTrack('position.x', [0, 1], [0, 10]);
const mixer = new THREE.AnimationMixer(object);
const action = mixer.clipAction(new THREE.AnimationClip('anim', 1, [track]));
action.play();
```

## ۳. Crossfade

```tsx
actions.walk.fadeOut(0.3);
actions.run.reset().fadeIn(0.3).play();
```

## ۴. Morph targets

```tsx
const clip = new THREE.AnimationClip('talk', 1, [
  new THREE.NumberKeyframeTrack('morphTargetInfluences[0]', [0, 0.5, 1], [0, 1, 0]),
]);
```

## ۵. Blending

```tsx
action1.setEffectiveWeight(0.7);
action2.setEffectiveWeight(0.3);
```

## ۶. Skeleton

```tsx
// Load GLB with skeleton
const { scene, animations } = useGLTF('/character.glb');
// Animations target bone names automatically
```

## ۷. State machine

```tsx
const [state, setState] = useState('idle');
const playAnimation = (name) => {
  actions[state]?.fadeOut(0.3);
  actions[name]?.reset().fadeIn(0.3).play();
  setState(name);
};
```

## ۸. Optimization

```ts
// Use LOD for animations
// Pause off-screen animations
// Use morph targets instead of skeletal when possible
// Profile with Chrome DevTools
```
