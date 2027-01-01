# جلسهٔ ۹۲ — Morph Targets

## اهداف

- Morph targets (blendshapes) چیستند.
- Facial animation با morph targets.
- Influence weights و interpolation.
- Expression presets.

## پیش‌نیاز

جلسهٔ ۹۱ (animation-mixer), جلسهٔ ۵۴ (rigging-animation-basics)

## مدت

۱ ساعت

## تئوری

### Morph Targets چیست؟

Morph targets (یا blendshapes) روش دیگری برای animation هستند — به جای bones، vertices مستقیماً deform می‌شوند. هر target یک "shape" است (مثلاً smile، blink) و influence weight (0..1) میزان اعمال آن را تعیین می‌کند.

### مزایا نسبت به Skeletal

| | Morph Targets | Skeletal |
|---|---|---|
| Complex shapes | ✅ excellent | ❌ hard |
| Facial animation | ✅ perfect | ⚠️ complex rig |
| Performance | ⚠️ vertex cost | ✅ bone cost |
| Setup | ✅ easier | ❌ complex rig |

### ساختار در Three.js

```ts
// Morph targets در BufferGeometry
geometry.morphAttributes.position = [
  new THREE.Float32BufferAttribute(smilePositions, 3),
  new THREE.Float32BufferAttribute(blinkPositions, 3),
];

// Influences
mesh.morphTargetInfluences[0] = 0.5; // smile = 50%
mesh.morphTargetInfluences[1] = 1.0; // blink = 100%
```

### استفاده در R3F

```tsx
function Face() {
  const meshRef = useRef<Mesh>(null);
  const [expression, setExpression] = useState('neutral');

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    // Lerp influences toward target expression
    const target = EXPRESSIONS[expression];
    for (let i = 0; i < meshRef.current.morphTargetInfluences.length; i++) {
      const targetValue = target[i] ?? 0;
      meshRef.current.morphTargetInfluences[i] += 
        (targetValue - meshRef.current.morphTargetInfluences[i]) * delta * 10;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1, 32, 32]} />
      {/* morphAttributes set up in useMemo */}
      <meshStandardMaterial />
    </mesh>
  );
}
```

### Expression Presets

```ts
const EXPRESSIONS = {
  neutral: { mouthSmile: 0, eyeBlink: 0, browRaise: 0 },
  smile: { mouthSmile: 1, eyeBlink: 0, browRaise: 0 },
  blink: { mouthSmile: 0, eyeBlink: 1, browRaise: 0 },
  surprise: { mouthSmile: 0.5, eyeBlink: 0, browRaise: 1 },
};
```

###Morph Target Creation در Blender

```python
# Blender: Shape Keys
import bpy

obj = bpy.context.active_object
obj.shape_key_add(name='Basis')
obj.shape_key_add(name='Smile')
# Edit vertices for smile shape
obj.shape_key_add(name='Blink')
# Edit vertices for blink shape

# Export to glTF — morph targets become morphAttributes
```

## کد مهم

```tsx
// Complete morph target system
const EXPRESSIONS: Record<string, Record<string, number>> = {
  neutral: {},
  smile: { mouthSmile: 1, cheekRaise: 0.6 },
  blink: { eyeBlink: 1 },
  surprise: { browRaise: 1, eyeWide: 1, mouthOpen: 0.8 },
};

function Face() {
  const meshRef = useRef<Mesh>(null);
  const influences = useRef<number[]>([]);

  const applyExpression = (exprName: string) => {
    const expr = EXPRESSIONS[exprName];
    if (!expr || !meshRef.current) return;
    
    // Lerp all influences toward expression
    for (let i = 0; i < meshRef.current.morphTargetInfluences.length; i++) {
      const targetName = meshRef.current.morphTargetDictionary?.[i];
      const target = expr[targetName] ?? 0;
      influences.current[i] = target;
    }
  };

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    for (let i = 0; i < meshRef.current.morphTargetInfluences.length; i++) {
      const target = influences.current[i] ?? 0;
      meshRef.current.morphTargetInfluences[i] += 
        (target - meshRef.current.morphTargetInfluences[i]) * delta * 8;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="#ffcc99" />
    </mesh>
  );
}
```

## اشتباهات رایج

- ❌ Too many morph targets → performance.
- ❌ Not lerping → abrupt changes.
- ❌ Wrong target names → no effect.
- ❌ Not normalizing influences → over-deformation.
- ❌ Using morph for body animation → wrong tool.

## Design Notes

- Morph targets = vertex-level control.
- Influences = blend weights.
- Expressions = presets.
- Lerp = smooth transitions.
- Facial animation = primary use case.

## جمع‌بندی

- Morph targets = blendshapes.
- Influences = 0..1 weights.
- Expressions = presets.
- Lerp = smooth animation.
- Facial animation = best use case.

## جلسهٔ بعد

جلسهٔ ۹۳ — GSAP Timelines.

## لینک‌ها

- جلسهٔ ۹۱ — animation-mixer
- جلسهٔ ۵۴ — rigging-animation-basics
- جلسهٔ ۱۲ — interpolation-easing
- جلسهٔ ۷۳ — gpgpu-particles
