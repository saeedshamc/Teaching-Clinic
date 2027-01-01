# جلسهٔ ۱۳۰ — Accessibility for 3D

## اهداف

- `prefers-reduced-motion` respect.
- Keyboard navigation برای 3D scenes.
- Text alternatives برای canvas.
- ARIA attributes.
- Contrast برای UI overlay.

## پیش‌نیاز

جلسهٔ ۱۲۹ (seo-for-3d-sites)

## مدت

۱ ساعت

## تئوری

### Reduced Motion

```ts
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduced) {
  // instant transitions, no camera fly-throughs, no auto-rotation
}
```

### Keyboard Navigation

Canvas inherently keyboard-inaccessible. راه‌حل:

```ts
const nav = new KeyboardNavigator();
nav.register({ key: 'ArrowLeft', description: 'Rotate left', action: () => rotate(-0.1) });
nav.register({ key: 'ArrowRight', description: 'Rotate right', action: () => rotate(0.1) });
nav.register({ key: 'ArrowUp', description: 'Zoom in', action: () => zoom(1.1) });
nav.register({ key: 'ArrowDown', description: 'Zoom out', action: () => zoom(0.9) });
```

### Text Alternatives

```html
<canvas aria-label="Interactive 3D chair viewer. Use arrow keys to rotate." role="application"></canvas>
<div id="canvas-description" class="sr-only">
  This is an interactive 3D model of an ergonomic office chair.
  Use arrow keys to rotate, +/- to zoom.
</div>
```

### Contrast

UI overlay روی 3D scene باید contrast کافی داشته باشد:
- Normal text: 4.5:1 (WCAG AA)
- Large text: 3:1
- UI components: 3:1

### Focus Management

وقتی user وارد canvas شد → focus trap. وقتی خارج شد → focus برگردد.

## کد مهم

```ts
// Reduced motion
const duration = adjustDuration(1000); // → 300ms if reduced

// Keyboard
nav.handleKey('ArrowLeft');

// Alt text
generateAltText({ title, objects, interactions });

// Contrast
meetsWCAG(contrastRatio('#000', '#FFF'), 'AA'); // true
```

## اشتباهات رایج

- ❌ Auto-rotate بدون reduced motion check.
- ❌ No keyboard alternative → inaccessible.
- ❌ Canvas بدون aria-label.
- ❌ Low contrast UI overlay.
- ❌ Focus trap بدون escape.

## Design Notes

- Reduced motion = respect user preference.
- Keyboard = full functionality alternative.
- Alt text = describe what user sees.
- Contrast = readable overlay.
- Focus = predictable navigation.

## جمع‌بندی

- Reduced motion → short/instant animations.
- Keyboard → arrow keys for navigation.
- Alt text → describe scene content.
- ARIA → role="application" for canvas.
- Contrast → WCAG AA minimum.

## جلسهٔ بعد

جلسهٔ ۱۳۱ — Compatibility & Fallbacks (آخر ماژول ۱۵).

## لینک‌ها

- جلسهٔ ۱۲۹ — seo-for-3d-sites
- جلسهٔ ۱۳۱ — compatibility-fallbacks
- جلسهٔ ۱۳۰ — این جلسه
