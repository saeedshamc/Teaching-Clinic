# راه‌حل تمرین‌های جلسهٔ ۶۱

## ۱. Texture check

```ts
const result = checkTextureMaps({
  hasBaseColor: true, hasNormal: true,
  hasRoughness: true, hasMetallic: true, hasAO: true,
});
```

## ۲. Resolution

```ts
const res = getTextureResolution(1, 3); // 2048 for medium distance
```

## ۳. Normal map

```python
# Blender
bpy.ops.object.bake(type='NORMAL',
    normal_space='TANGENT',
    margin=16)
# Or use "Bake" in Cycles
```

## ۴. AO

```python
bpy.ops.object.bake(type='AO',
    margin=16)
# Or use "Bake" → "Ambient Occlusion"
```

## ۵. Atlas

```python
# Blender
bpy.ops.uv.pack_islands(margin=0.02)
# Or use external tool like xatlas
```

## ۶. Decals

```ts
// Project texture onto surface
const decal = new Mesh(
  new PlaneGeometry(1, 1),
  new MeshBasicMaterial({ map: damageTexture, transparent: true })
);
decal.position.copy(hitPoint);
decal.lookAt(hitNormal);
```

## ۷. Parallax

```glsl
// Fragment shader
vec2 parallaxOffset(vec2 uv, vec3 viewDir, sampler2D heightMap) {
  float height = texture2D(heightMap, uv).r;
  float scale = 0.04;
  return uv + viewDir.xy * height * scale;
}
```

## ۸. Procedural

```glsl
// Simple noise
float noise(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}
```
