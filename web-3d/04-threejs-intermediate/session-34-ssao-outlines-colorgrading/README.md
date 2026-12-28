# جلسهٔ ۳۴ — SSAO، Outlines و Color Grading

## اهداف

- Screen-Space Ambient Occlusion (SSAO) را بفهمید.
- Edge detection برای outlines بسازید.
- Color grading با lift/gamma/gain، saturation، contrast، temperature.
- هزینهٔ visual fidelity vs performance را بسنجید.

## پیش‌نیاز

جلسهٔ ۳۳ (bloom-dof)

## مدت

۲ ساعت

## تئوری

### SSAO — چرا مهم است

Ambient occlusion در گوشه‌ها و شکاف‌ها سایه می‌سازد — realism می‌دهد. SSAO این کار را screen-space انجام می‌دهد (بدون geometry extra).

```
برای هر pixel:
  - normal و depth را بخوان
  - kernel samples در اطراف بگیر
  - اگر sample نزدیک‌تر و normal متفاوت → occlusion
  - رنگ را تیره کن
```

### Outline Detection

دو روش:
1. **Depth-based**: اگر depth difference > threshold → edge
2. **Normal-based**: اگر normal difference > threshold → edge

برای toon/cel-shaded look عالی است.

### Color Grading

| Control | Effect |
|---|---|
| Lift | سایه‌ها را روشن/تیره می‌کند |
| Gamma | midtones را تنظیم می‌کند |
| Gain | highlights را تنظیم می‌کند |
| Saturation | رنگی یا خاکستری |
| Contrast | dynamic range |
| Temperature | گرم/سرد |
| Tint | سبز/بنفش |

## کد مهم

```glsl
// SSAO kernel sampling
for (int i = 0; i < samples; i++) {
  float angle = float(i) * 2.399963; // golden angle
  vec2 offset = vec2(cos(angle), sin(angle)) * dist;
  // check occlusion...
}

// Outline edge detection
float edge = 0.0;
for (neighbors) {
  if (abs(depthDiff) > threshold || normalDiff > threshold) edge = 1.0;
}
```

## اشتباهات رایج

- ❌ SSAO radius خیلی بزرگ → همه‌چیز تیره.
- ❌ Outline threshold خیلی حساس → نویز.
- ❌ Grading saturation > 1.5 → unnatural colors.
- ❌ temperature بدون mood → inconsistent look.

## Design Notes

- SSAO = subtle realism — overuse = dirty look.
- Outlines = stylized — برای cartoon/anime aesthetic.
- Grading = mood — teal-orange برای cinematic، noir برای drama.

## جمع‌بندی

- SSAO برای realism، outlines برای style، grading برای mood.
- همه screen-space — نیاز به depth/normal textures.

## جلسهٔ بعد

جلسهٔ ۳۵ — Instancing برای هزاران object.

## لینک‌ها

- جلسهٔ ۳۵ — instancing
- جلسهٔ ۳۶ — LOD
- جلسهٔ ۱۴ — performance optimization
