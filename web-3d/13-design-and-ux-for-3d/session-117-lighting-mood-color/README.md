# جلسهٔ ۱۱۷ — Lighting, Mood & Color

## اهداف

- Three-point lighting برای 3D scenes.
- Mood presets (dramatic, warm, cool, mystical).
- Color grading و temperature.
- Shadow quality presets.

## پیش‌نیاز

جلسهٔ ۱۱۶ (art-direction-composition)

## مدت

۱ ساعت

## تئوری

### Three-Point Lighting

کلاسیک‌ترین setup برای product/portrait:

```
        KEY (main light)
         ╲
          ╲
    FILL ──●── RIM
         subject
```

| Light | Position | Intensity | Purpose |
|---|---|---|---|
| Key | Above-front-side | High (1.5-2.0) | Main illumination |
| Fill | Opposite side | Low (0.3-0.6) | Fill shadows |
| Rim | Behind | Medium (0.8-1.2) | Edge separation |

### Mood Presets

| Mood | Key | Fill | Rim | Color Temp | Contrast |
|---|---|---|---|---|---|
| Dramatic | 2.0 | 0.2 | 1.5 | Cool | High |
| Warm & Cozy | 1.2 | 0.5 | 0.5 | Warm | Medium |
| Cool & Tech | 1.0 | 0.4 | 1.0 | Cool | Medium |
| Mystical | 0.8 | 0.3 | 1.2 | Cool | High |
| Natural | 1.0 | 0.6 | 0.4 | Neutral | Low |

### Color Temperature

| Temp | Kelvin | RGB | Mood |
|---|---|---|---|
| Warm | ~3000K | [1.0, 0.9, 0.8] | Cozy, golden |
| Neutral | ~6500K | [1.0, 1.0, 1.0] | Natural |
| Cool | ~10000K | [0.8, 0.9, 1.0] | Clinical, tech |

### Color Grading

Post-processing parameters:

- **Exposure**: overall brightness (0.5-2.0)
- **Contrast**: difference between lights/darks (0.5-2.0)
- **Saturation**: color intensity (0-2.0)
- **Temperature**: warm↔cool (-1 to +1)
- **Tint**: green↔magenta (-1 to +1)

### Shadow Quality

| Preset | Map Size | Use case |
|---|---|---|
| Low | 512 | Mobile, performance |
| Medium | 1024 | Desktop, balanced |
| High | 2048 | Desktop, quality |

## کد مهم

```ts
// Apply mood preset
const mood = MOOD_PRESETS.find(m => m.name === 'Dramatic');
scene.add(new THREE.AmbientLight(0xffffff, mood.ambient));
keyLight.intensity = mood.keyIntensity;
fillLight.intensity = mood.fillIntensity;

// Color grading (post-processing)
const grade = COLOR_GRADES[1]; // cinematic
renderer.toneMappingExposure = grade.exposure;
// Apply contrast/saturation via shader
```

## اشتباهات رایج

- ❌ Only one light → flat, boring.
- ❌ Key light too bright → harsh shadows.
- ❌ No rim light → objects blend into background.
- ❌ Wrong color temp → unnatural look.
- ❌ Shadow map too small → pixelated shadows.

## Design Notes

- Lighting = emotion.
- Three-point = professional look.
- Color temp = time of day.
- Grading = final polish.
- Shadows = depth cue.

## جمع‌بندی

- Three-point = standard for product.
- Mood presets = emotional range.
- Color temp = warm/cool balance.
- Grading = cinematic polish.
- Shadows = quality indicator.

## جلسهٔ بعد

جلسهٔ ۱۱۸ — Typography & 3D.

## لینک‌ها

- جلسهٔ ۱۱۶ — art-direction-composition
- جلسهٔ ۱۱۷ — این جلسه
- جلسهٔ ۱۱۵ — spline-nocode
