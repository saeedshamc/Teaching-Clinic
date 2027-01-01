# دموی ۷ — Audio-Reactive Shader

دموی واقعی از جلسهٔ ۱۰۰ (audio-reactive-motion): Web Audio API → AnalyserNode → shader uniforms.

## اجرا

```bash
cd web-3d/demos/audio-reactive
npx vite        # dev server
npx vite build
```

## چه چیزی پوشش داده می‌شود

- دکمهٔ "Start audio" (الزامی — autoplay policy)
- **Drone تولیدی**: ۵ oscillator (bass/mid/high) + lowpass filter با LFO — بدون فایل صوتی
- `AnalyserNode` → `getByteFrequencyData` → ۳ band (bass/mid/high) با smoothing
- Bandها به‌عنوان uniform وارد fragment shader می‌شوند:
  - bass → تغییر domain scale + radial pulse + pink tint
  - mid → warp شدت
  - high → shimmer ی
- Readout زندهٔ مقادیر band در UI
- Mouse position → uniform `uMouse`
