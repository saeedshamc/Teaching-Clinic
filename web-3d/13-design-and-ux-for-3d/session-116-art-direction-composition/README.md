# جلسهٔ ۱۱۶ — Art Direction & Composition

## اهداف

- Art direction برای 3D scenes.
- Rule of thirds و focal points.
- Visual hierarchy و attention scoring.
- Camera framing و composition.

## پیش‌نیاز

جلسهٔ ۱۱۵ (spline-nocode)

## مدت

۱ ساعت

## تئوری

### Art Direction چیست؟

Art direction یعنی **تصمیم‌گیری بصری** — چه چیزی کجاست، چه رنگی، چه نوری، چه hierarchy‌ای. در 3D هم همین است ولی با camera، lighting، motion.

### Rule of Thirds

Grid 3×3 —(subject را روی intersection قرار دهید، نه مرکز):

```
┌─────┬─────┬─────┐
│  •  │  •  │  •  │  ← focal points
├─────┼─────┼─────┤
│  •  │  •  │  •  │
├─────┼─────┼─────┤
│  •  │  •  │  •  │
└─────┴─────┴─────┘
```

### Visual Hierarchy

هر element یک **attention score** دارد:

```
score = importance*0.4 + contrast*0.3 + motion*0.2 + size*0.1
```

- Primary: score > 0.7
- Secondary: 0.4-0.7
- Accent: < 0.4

### Camera Framing

- **Fit distance**: `distance = subjectSize / tan(fov/2)` — subject در frame باشد.
- **Thirds offset**: subject را روی third قرار دهید نه مرکز.
- **Leading lines**: lines که چشم را به focal point هدایت می‌کنند.

### Color Harmony

| Harmony | Colors | Mood |
|---|---|---|
| Complementary | Opposite on wheel | High contrast, dynamic |
| Analogous | Adjacent | Calm, cohesive |
| Triadic | 120° apart | Balanced, vibrant |
| Monochromatic | Same hue | Elegant, minimal |

## کد مهم

```ts
// Check if subject is on thirds
if (onThirdsIntersection(screenX, screenY)) {
  // Good composition
}

// Sort elements by attention
const sorted = sortByAttention(elements);
// sorted[0] = primary focal point

// Calculate camera distance
const dist = fitDistance(subjectRadius, 60, aspect, 1.2);
camera.position.set(0, 0, dist);
```

## اشتباهات رایج

- ❌ Subject در مرکز → boring composition.
- ❌ Too many focal points → visual chaos.
- ❌ No depth layers → flat scene.
- ❌ Colors clash → unprofessional look.
- ❌ Motion everywhere → distracting.

## Design Notes

- Composition = intentionality.
- Hierarchy = guide the eye.
- Color = emotion.
- Motion = attention.
- Negative space = breathing room.

## جمع‌بندی

- Rule of thirds = classic composition.
- Visual hierarchy = attention management.
- Camera framing = fit + offset.
- Color harmony = mood.
- Checklist = verify before ship.

## جلسهٔ بعد

جلسهٔ ۱۱۷ — Lighting, Mood & Color.

## لینک‌ها

- جلسهٔ ۱۱۶ — این جلسه
- جلسهٔ ۱۱۷ — lighting-mood-color
- جلسهٔ ۱۱۵ — spline-nocode
