# راه‌حل تمرین‌های جلسهٔ ۲۰

## ۱. Offset animation

```ts
tex.offset.x += delta * 0.1;
```

## ۲. Mirror wrapping

```ts
tex.wrapS = tex.wrapT = THREE.MirroredRepeatWrapping;
tex.repeat.set(4, 4);
```

## ۳. Brick texture

```ts
function createBrickTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#8b4513"; ctx.fillRect(0,0,256,256);
  ctx.fillStyle = "#a0522d";
  const bh = 32, bw = 64;
  for (let row = 0; row < 8; row++) {
    const offset = row % 2 ? bw/2 : 0;
    for (let col = -1; col < 6; col++) {
      ctx.fillRect(col*bw + offset, row*bh, bw-4, bh-4);
    }
  }
  return new THREE.CanvasTexture(c);
}
```

## ۴. Multi-material

```ts
const materials = [red, green, blue, yellow, purple, orange];
const mesh = new THREE.Mesh(geo, materials);
// BoxGeometry order: +x, -x, +y, -y, +z, -z
```

## ۵. UV distortion

```ts
const uv = geo.attributes.uv;
// Pinch center of sphere
for (let i = 0; i < uv.count; i++) {
  const u = uv.getX(i) - 0.5;
  const v = uv.getY(i) - 0.5;
  uv.setXY(i, u * 0.5 + 0.5, v * 0.5 + 0.5); // compress to center
}
```

## ۶. Texture atlas

```ts
const atlas = createAtlasTexture(); // 2×2 grid
const geo = new THREE.BoxGeometry(1,1,1);
// Modify UVs per face to point to different quadrants
const uv = geo.attributes.uv;
// Face 0 (+x): uv *= 0.5, offset (0,0.5)
// Face 1 (-x): uv *= 0.5, offset (0.5,0.5)
// etc.
```

## ۷. Triplanar (simplified)

```glsl
// In fragment shader:
vec3 blend = abs(normal);
blend /= (blend.x + blend.y + blend.z);
vec4 cx = texture2D(tex, vWorldPos.zy);
vec4 cy = texture2D(tex, vWorldPos.xz);
vec4 cz = texture2D(tex, vWorldPos.xy);
vec4 color = cx*blend.x + cy*blend.y + cz*blend.z;
```
