# جلسهٔ ۱۱۹ — Hybrid HTML + 3D Layouts

## اهداف

- ترکیب HTML UI با 3D canvas.
- Camera UX patterns.
- Scroll integration برای storytelling.
- DOM overlay management.

## پیش‌نیاز

جلسهٔ ۱۱۸ (typography-and-3d)

## مدت

۱ ساعت

## تئوری

### چرا Hybrid؟

3D canvas تنها برای graphics نیست — باید با HTML UI ترکیب شود:

- **SEO**: HTML content برای search engines.
- **Accessibility**: DOM elements برای screen readers.
- **UX**: familiar HTML patterns برای users.
- **Performance**: HTML rendering سریع‌تر از 3D.

### Layout Patterns

| Pattern | Canvas | Overlays | Scroll |
|---|---|---|---|
| **Hero 3D** | Fixed background | Nav, CTA | Parallax |
| **Product Viewer** | Interactive canvas | Title, price, controls | Instant |
| **Scroll Story** | Fixed canvas | Chapter text | Parallax |

### Z-Index Layers

```
background (0) → canvas (1) → overlay (10) → ui (100)
```

Canvas باید زیر HTML باشد ولی بالای background.

### Camera UX Patterns

| Pattern | Controls | Best for | Accessibility |
|---|---|---|---|
| **Orbit** | Drag rotate, scroll zoom | Product viewers | Keyboard arrows |
| **Follow** | Camera follows subject | Characters, vehicles | Reduced motion |
| **Fixed** | Auto-animation | Backgrounds, heroes | Pause button |
| **Cinematic** | Scroll-driven path | Storytelling | Skip button |

### Scroll Integration

```ts
// Scroll-driven camera
const scrollProgress = window.scrollY / (document.body.scrollHeight - window.innerHeight);
const cameraPos = lerp(startPos, endPos, scrollProgress);
camera.position.copy(cameraPos);

// Overlay content changes with scroll
if (scrollProgress > 0.5) showChapter2();
```

### DOM Overlay Management

```ts
const overlays = createOverlayManager(layout);
overlays.update('cta', { content: 'New Text' });
overlays.remove('old-overlay');
```

## کد مهم

```tsx
// Hybrid layout structure
<div className="relative h-screen">
  <canvas id="3d-canvas" className="fixed inset-0 z-0 pointer-events-none" />
  <div className="absolute top-4 left-4 z-10">
    <nav>Logo + Links</nav>
  </div>
  <div className="absolute bottom-4 center z-10">
    <button>Call to Action</button>
  </div>
</div>
```

## اشتباهات رایج

- ❌ Canvas بدون pointer-events: none → blocks UI clicks.
- ❌ Too many overlays → performance issues.
- ❌ No keyboard alternative → accessibility fail.
- ❌ Scroll jank → no debounce/throttle.
- ❌ Z-index conflicts → elements hidden.

## Design Notes

- Hybrid = best of both worlds.
- HTML = accessibility + SEO.
- 3D = immersion + interaction.
- Camera UX = user control vs guidance.
- Scroll = storytelling vehicle.

## جمع‌بندی

- Hybrid = HTML UI + 3D canvas.
- Layout patterns = hero, product, scroll story.
- Camera UX = orbit, follow, fixed, cinematic.
- Z-index = proper layering.
- Scroll = parallax storytelling.

## جلسهٔ بعد

جلسهٔ ۱۲۰ — Loading, Mobile & Visual System.

## لینک‌ها

- جلسهٔ ۱۱۸ — typography-and-3d
- جلسهٔ ۱۱۷ — lighting-mood-color
- جلسهٔ ۱۱۶ — art-direction-composition
