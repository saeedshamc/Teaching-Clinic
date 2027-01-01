# جلسهٔ ۱۱۸ — Typography & 3D

## اهداف

- 3D text (TextGeometry) برای logos و headlines.
- HTML overlay برای UI text.
- SDF text و canvas texture.
- Readability guidelines.

## پیش‌نیاز

جلسهٔ ۱۱۷ (lighting-mood-color)

## مدت

۱ ساعت

## تئوری

### چهار روش برای text در 3D

| Method | Pros | Cons | Best for |
|---|---|---|---|
| **3D Text** | Real geometry, interactive, lighting | Heavy, font loading | Logos, hero titles |
| **HTML Overlay** | Crisp, SEO, accessible, fast | No 3D depth | UI, labels, captions |
| **SDF Text** | Scalable, GPU efficient | Complex setup | HUD, minimaps |
| **Canvas Texture** | Simple, any font | Not interactive | Signs, billboards |

### 3D Text (TextGeometry)

```ts
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';

const loader = new FontLoader();
loader.load('/fonts/helvetiker.json', (font) => {
  const geometry = new TextGeometry('Hello', {
    font,
    size: 1,
    depth: 0.2,
    curveSegments: 12,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
  });
  const mesh = new THREE.Mesh(geometry, material);
});
```

### HTML Overlay

```tsx
// Best for UI text — crisp, accessible, SEO-friendly
<div className="absolute top-4 left-4 text-white text-2xl font-bold">
  Your Title
</div>
```

### Typography Scale

| Level | Size | Depth | Weight | Use |
|---|---|---|---|---|
| Hero | 3.0 | 0.3 | Bold | Main headline |
| Heading | 2.0 | 0.2 | Bold | Section titles |
| Subheading | 1.2 | 0.1 | Medium | Subtitles |
| Body | 0.8 | 0.05 | Regular | Descriptions |
| Caption | 0.5 | 0.02 | Regular | Labels |

### Readability Guidelines

- **Min font size**: 16px equivalent
- **Contrast**: 4.5:1 minimum (WCAG AA)
- **Line height**: 1.4-1.6
- **3D text depth**: 0.05-0.2 units
- **Camera distance**: text fills 30-50% of frame

## کد مهم

```ts
// Calculate text width for centering
function centerText(text: string, fontSize: number): number {
  const width = text.length * fontSize * 0.6; // avg char width
  return -width / 2;
}

// Choose text approach
function chooseTextMethod(content: string, interactive: boolean): TextApproach {
  if (interactive) return '3d-text';
  if (content.length > 100) return 'html-overlay';
  return 'canvas-texture';
}
```

## اشتباهات رایج

- ❌ 3D text برای body text → unreadable.
- ❌ Font loading بدون fallback → missing text.
- ❌ Text depth too much → letters merge.
- ❌ No alt text → accessibility fail.
- ❌ Canvas texture for dynamic text → blurry.

## Design Notes

- 3D text = statement، نه paragraph.
- HTML overlay = readability first.
- SDF = performance for many labels.
- Canvas = simple signs.
- Typography = hierarchy در 3D.

## جمع‌بندی

- 4 روش برای text در 3D.
- 3D text برای logos، HTML برای UI.
- Typography scale = consistent hierarchy.
- Readability = accessibility + UX.
- Font loading = critical path.

## جلسهٔ بعد

جلسهٔ ۱۱۹ — Hybrid HTML + 3D Layouts.

## لینک‌ها

- جلسهٔ ۱۱۷ — lighting-mood-color
- جلسهٔ ۱۱۶ — art-direction-composition
- جلسهٔ ۱۱۵ — spline-nocode
