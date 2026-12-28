# جلسهٔ ۳۸ — Sprites و 3D Text

## اهداف

- `THREE.Sprite` برای camera-facing elements.
- Canvas-based text sprites.
- 3D text با TextGeometry و FontLoader.
- Labels و name tags در 3D space.

## پیش‌نیاز

جلسهٔ ۲۰ (textures), جلسهٔ ۳۷ (particles)

## مدت

۱٫۵ ساعت

## تئوری

### Sprites vs Meshes

| Feature | Sprite | Mesh |
|---|---|---|
| Orientation | Always faces camera | Fixed orientation |
| Geometry | Quad | Any geometry |
| Use | Labels, icons, billboards | 3D objects |

### Text Sprite

Canvas → Texture → SpriteMaterial → Sprite. Simple and fast.

```ts
const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
ctx.fillText("Hello", x, y);
const texture = new THREE.CanvasTexture(canvas);
const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture }));
```

### 3D Text — TextGeometry

نیاز به font JSON — از FontLoader load کنید:

```ts
const loader = new FontLoader();
loader.load("font.json", font => {
  const geometry = new TextGeometry("Hello", { font, size: 1 });
  const mesh = new THREE.Mesh(geometry, material);
});
```

### Sprite Scale

Sprites در world space هستند — برای consistent screen size، scale را با distance adjust کنید.

## کد مهم

```ts
// Text sprite
const sprite = createTextSprite("Score: 100", { fontSize: 48 });
scene.add(sprite);

// 3D text
const font = await loadFont();
const text = create3DText("Welcome", font, { size: 2 });
const mesh = new THREE.Mesh(text, new THREE.MeshStandardMaterial());
scene.add(mesh);

// Object label
const label = createObjectLabel(object, "Player", new THREE.Vector3(0, 2, 0));
```

## اشتباهات رایج

- ❌ Sprite بدون depthTest: false → hidden behind objects.
- ❌ Canvas texture بدون needsUpdate → blank.
- ❌ TextGeometry بدون font → error.
- ❌ Sprite scale خیلی بزرگ → covers screen.

## Design Notes

- Sprites برای UI در 3D — score, labels, indicators.
- 3D text برای signage, titles — integrated در scene.
- depthTest: false برای HUD-like overlays.
- depthTest: true برای world-space labels.

## جمع‌بندی

- Sprites برای camera-facing 2D در 3D.
- TextGeometry برای real 3D text.
- Canvas textures برای dynamic content.

## جلسهٔ بعد

جلسهٔ ۳۹ — Render Targets، Clipping و Stencil.

## لینک‌ها

- جلسهٔ ۳۹ — render targets
- جلسهٔ ۳۷ — particles
- جلسهٔ ۱۴ — performance optimization
