# جلسهٔ ۴۱ — glTF Structure

## اهداف

- ساختار glTF/GLB را بفهمید — JSON + binary buffers.
- Accessors، bufferViews و buffers را decode کنید.
- Mesh، node و scene graph را inspect کنید.
- Material و texture structure را بشناسید.

## پیش‌نیاز

جلسهٔ ۱۵ (BufferGeometry), جلسهٔ ۲۰ (textures)

## مدت

۲ ساعت

## تئوری

### glTF چیست؟

**glTF** = "JPEG of 3D" — open standard برای 3D assets. دو format:

| Format | Extension | Structure |
|---|---|---|
| glTF | `.gltf` | JSON + separate `.bin` + textures |
| GLB | `.glb` | Single binary: JSON chunk + BIN chunk |

### glTF JSON Structure

```json
{
  "asset": { "version": "2.0" },
  "scene": 0,
  "scenes": [{ "nodes": [0, 1, 2] }],
  "nodes": [{ "mesh": 0, "translation": [0, 0, 0] }],
  "meshes": [{ "primitives": [{ "attributes": { "POSITION": 0 }, "indices": 1 }] }],
  "accessors": [{ "bufferView": 0, "componentType": 5126, "count": 24, "type": "VEC3" }],
  "bufferViews": [{ "buffer": 0, "byteOffset": 0, "byteLength": 288 }],
  "buffers": [{ "byteLength": 840 }]
}
```

### Accessors

دسترسی به data در buffer — type، count، componentType:

| Type | Components | Use |
|---|---|---|
| SCALAR | 1 | indices, weights |
| VEC2 | 2 | UVs |
| VEC3 | 3 | positions, normals |
| VEC4 | 4 | tangents, colors |
| MAT4 | 16 | transforms |

### GLB Structure

```
[Header: magic, version, length]
[Chunk 0: JSON length, type, JSON data]
[Chunk 1: BIN length, type, binary data]
```

## کد مهم

```ts
// Parse GLB
const { json, binary } = parseGLB(arrayBuffer);

// Get accessor info
const info = accessorInfo(gltf, 0);
// → { componentType: "FLOAT", componentsPerElement: 3, count: 24, byteLength: 288 }

// Mesh stats
const stats = meshStats(gltf);
// → { totalVertices: 24000, totalTriangles: 12000, materialsUsed: Set(3) }
```

## اشتباهات رایج

- ❌ bufferView index 0 را falsy فرض نکنید — `if (!bufferView)` bug.
- ❌ componentType را string فرض نکنید — number است (5126 = FLOAT).
- ❌ accessor.byteOffset را فراموش نکنید — relative to bufferView.
- ❌ GLB chunk order را فرض نکنید — JSON first, BIN second.

## Design Notes

- glTF = web-native — browser می‌تواند direct parse کند.
- GLB = single file — easier CDN، fewer requests.
- Accessors = typed views — GPU buffers بدون copy.
- Min/max در accessors برای bounding box calculations.

## جمع‌بندی

- glTF = JSON description + binary buffers.
- Accessors = typed data views.
- GLB = single-file binary format.

## جلسهٔ بعد

جلسهٔ ۴۲ — Loading و Inspecting Models با GLTFLoader.

## لینک‌ها

- جلسهٔ ۴۲ — loading models
- جلسهٔ ۱۵ — BufferGeometry
- جلسهٔ ۲۴ — loaders
