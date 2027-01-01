# راه‌حل تمرین‌های جلسهٔ ۱۰۷

## ۱. Renderer init

```ts
const mgr = new WebGPURendererManager();
const info = await mgr.init();
console.log(info.backend); // 'webgl2' in Node, 'webgpu' in browser
```

## ۲. Force backend

```ts
// backend explicit wins (checked first)
await mgr.init({ backend: 'webgpu', forceWebGL: true }); // → 'webgpu'
await mgr.init({ forceWebGL: true }); // → 'webgl2'
```

## ۳. TSL graph

```ts
const mixNode = tslNode('mix',
  tslVec3(1, 0, 0),  // red
  tslVec3(0, 0, 1),  // blue
  tslNode('uv')      // uv.x as factor
);
```

## ۴. Compute node

```ts
const node = createComputeNode('update', WGSL, [
  { name: 'particles', type: 'storage' },
  { name: 'params', type: 'uniform' },
]);
```

## ۵. Fresnel

```ts
const N = tslNode('normalWorld');
const V = tslNode('normalize', tslNode('sub', tslNode('cameraPosition'), tslNode('positionWorld')));
const f = tslNode('pow', tslNode('sub', tslFloat(1), tslNode('dot', N, V)), tslFloat(3));
const color = tslNode('mix', tslVec3(0.1,0.1,0.1), tslVec3(1,0.8,0.2), f);
```

## ۶. Wave

```ts
const pos = tslNode('position');
const t = tslNode('time');
const uv = tslNode('uv');
const wave = tslNode('sin', tslNode('add', tslNode('mul', uv, tslFloat(10)), t));
const displaced = tslNode('add', pos, tslNode('vec3', wave, tslFloat(0), tslFloat(0)));
```

## ۷. Migration

```ts
// Automated: find/replace
// 'three' → 'three/webgpu'
// 'WebGLRenderer' → 'WebGPURenderer'
// 'ShaderMaterial' → 'NodeMaterial' (manual TSL conversion needed)
```

## ۸. TSL → WGSL

```wgsl
// TSL: mix(red, blue, uv.x)
// WGSL:
@fragment fn fs(@location(0) uv: vec2f) -> @location(0) vec4f {
  let color = mix(vec3f(1,0,0), vec3f(0,0,1), uv.x);
  return vec4f(color, 1.0);
}
```
