# جلسه ۹۶ — Offscreen Rendering و Accessibility

## اهداف یادگیری
- Offscreen Rendering چیست و چه زمانی لازم است
- `webContents.paint` API
- Screenshot capture بدون window
- Accessibility features در Electron
- Screen reader support

## پیش‌نیازها
- جلسه ۹۵: WebContentsView
- آشنایی با webContents API

## مدت زمان پیشنهادی
۴۵ دقیقه

## Offscreen Rendering چیست؟

`webContents` را بدون نمایش window رندر می‌کند — برای:
- Screenshot generation
- PDF generation
- Thumbnail generation
- Testing بدون UI
- Headless rendering

## فعال‌سازی

```js
const win = new BrowserWindow({
  show: false,  // hidden window
  webPreferences: {
    offscreen: true,  // enable offscreen rendering
  },
});
```

یا با `webContents` موجود:

```js
const view = new WebContentsView();
view.webContents.setBackgroundThrottling(false);
```

## Screenshot Capture

```js
// Capture screenshot
const image = await win.webContents.capturePage();
const pngBuffer = image.toPNG();
fs.writeFileSync("screenshot.png", pngBuffer);
```

## Paint Events (Offscreen)

```js
win.webContents.on("paint", (event, dirtyRect, image) => {
  // image = NativeImage
  const png = image.toPNG();
  fs.writeFileSync("frame.png", png);
});

// Request continuous painting
win.webContents.startPainting();
// Stop when done
win.webContents.stopPainting();
```

## Use Cases

- **Auto-screenshot**: capture بعد از load
- **PDF export**: `webContents.printToPDF()`
- **Video recording**: frame-by-frame capture
- **Testing**: visual regression بدون UI
- **Thumbnails**: web page preview

## Accessibility در Electron

### Screen Reader Support

```html
<!-- Semantic HTML -->
<nav aria-label="Main navigation">
  <ul>
    <li><a href="/" aria-current="page">Home</a></li>
  </ul>
</nav>

<main>
  <h1>Page Title</h1>
  <p>Content...</p>
</main>
```

### ARIA Labels

```html
<button aria-label="Close dialog" onclick="close()">×</button>
<input type="text" aria-label="Search" placeholder="Search...">
<img src="logo.png" alt="Company Logo">
```

### Keyboard Navigation

```js
// Trap focus in modal
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
  if (e.key === "Tab") trapFocus(e);
});
```

### High Contrast

```css
@media (prefers-contrast: high) {
  body { background: black; color: white; }
}
```

## کد جلسه
`src/` — پروژه با:
- `main.js` — offscreen window + screenshot
- `capture.js` — screenshot utility
- `renderer/` — test page
- `accessibility/` — a11y examples

## نکات
- Offscreen = hidden window, نه truly headless
- `capturePage()` برای static screenshot
- `paint` events برای continuous capture
- Accessibility = semantic HTML + ARIA + keyboard nav
- Test with screen readers (NVDA, VoiceOver)

## جمع‌بندی
- Offscreen rendering برای screenshots/PDF/testing
- Accessibility برای screen readers و keyboard users
- Semantic HTML مهم‌ترین بخش a11y است
- جلسه بعد: i18n
