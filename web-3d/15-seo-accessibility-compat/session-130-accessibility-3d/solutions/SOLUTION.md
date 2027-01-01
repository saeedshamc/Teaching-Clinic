# راه‌حل تمرین‌های جلسهٔ ۱۳۰

## ۱. Reduced motion

```ts
adjustDuration(2000, true) === 200; // capped at 200ms
adjustDuration(2000, false) === 2000;
```

## ۲. Keyboard nav

```ts
const nav = new KeyboardNavigator();
const fn = vi.fn();
nav.register({ key: 'ArrowLeft', description: 'Rotate left', action: fn });
nav.handleKey('ArrowLeft'); // → fn called
```

## ۳. Alt text

```ts
generateAltText({
  title: 'Chair Viewer',
  objects: [{ name: 'Chair', description: 'Ergonomic', position: 'center' }],
  interactions: ['rotate']
});
// "Chair Viewer. Chair at center — Ergonomic. Interactions: rotate."
```

## ۴. Contrast

```ts
contrastRatio('#000000', '#FFFFFF') ≈ 21;
meetsWCAG(21, 'AA') === true;
meetsWCAG(4.4, 'AA') === false;
```

## ۵. Keyboard help

```ts
const nav = new KeyboardNavigator();
nav.register({ key: 'ArrowLeft', description: 'Rotate left', action: () => {} });
nav.register({ key: 'ArrowRight', description: 'Rotate right', action: () => {} });
nav.getHelpText() === 'ArrowLeft: Rotate left\nArrowRight: Rotate right';
```

## ۶. Focus management

```ts
const fm = new FocusManager();
fm.setCanvas(canvas);
fm.enter(); // canvas.focus()
// ... user interacts
fm.exit(); // previousFocus.focus()
```

## ۷. Full a11y audit

```ts
function auditCanvas(canvas: HTMLCanvasElement): string[] {
  const issues: string[] = [];
  if (!canvas.getAttribute('aria-label')) issues.push('Missing aria-label');
  if (!canvas.getAttribute('tabindex')) issues.push('Missing tabindex');
  if (canvas.getAttribute('role') !== 'application') issues.push('Wrong role');
  return issues;
}
```

## ۸. Screen reader simulation

```ts
class RateLimitedAnnouncer {
  private lastAnnounce = 0;
  private queue: string[] = [];
  announce(msg: string, minInterval = 1000) {
    const now = Date.now();
    if (now - this.lastAnnounce >= minInterval) {
      this.liveRegion.textContent = msg;
      this.lastAnnounce = now;
    } else {
      this.queue.push(msg);
    }
  }
}
```
