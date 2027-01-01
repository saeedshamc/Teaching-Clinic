# راه‌حل تمرین‌های جلسهٔ ۱۱۹

## ۱. Layout pattern

```ts
const layout = LAYOUT_PATTERNS.productViewer;
expect(layout.canvas.pointerEvents).toBe('auto');
expect(layout.overlays.some(o => o.type === 'button')).toBe(true);
```

## ۲. Z-index

```ts
calculateZIndex('background') === 0
calculateZIndex('canvas') === 1
calculateZIndex('overlay') === 10
calculateZIndex('ui') === 100
```

## ۳. Overlay manager

```ts
const manager = createOverlayManager(LAYOUT_PATTERNS.hero3d);
manager.update('nav', { content: 'New Logo' });
expect(manager.get('nav')?.content).toBe('New Logo');
manager.remove('cta');
expect(manager.get('cta')).toBeUndefined();
```

## ۴. Camera UX

```ts
CAMERA_UX_PATTERNS.forEach(p => {
  expect(p.controls.length).toBeGreaterThan(0);
  expect(p.accessibility.length).toBeGreaterThan(0);
});
```

## ۵. Scroll-driven scene

```ts
const scrollConfig: ScrollConfig = {
  trigger: 'scroll',
  direction: 'vertical',
  behavior: 'parallax',
  sections: [
    { id: 'intro', scrollRange: [0, 0.3], cameraPath: [...], overlayContent: 'Welcome' },
    { id: 'main', scrollRange: [0.3, 0.7], cameraPath: [...], overlayContent: 'Main content' },
  ],
};
```

## ۶. Mobile adaptation

```ts
const mobile = adaptLayoutForMobile(LAYOUT_PATTERNS.productViewer);
// Check overlays are simplified
```

## ۷. Hybrid router

```ts
function transitionLayout(from: HybridLayout, to: HybridLayout) {
  // Fade out canvas
  // Slide out overlays
  // Fade in new canvas
  // Slide in new overlays
}
```

## ۸. Performance monitor

```ts
class PerformanceMonitor {
  trackFPS(fps: number) {
    if (fps < 30) warn('Low FPS');
  }
  trackOverlays(count: number) {
    if (count > 10) warn('Too many overlays');
  }
}
```
