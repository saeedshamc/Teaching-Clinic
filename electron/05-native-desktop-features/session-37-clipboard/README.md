# جلسه ۳۷ — Clipboard

## اهداف یادگیری
- `clipboard` module در main
- `navigator.clipboard` در renderer (Web API)
- text, html, rtf, image formats
- read/write با IPC
- clipboard history (پیشرفته)
- paste detection

## پیش‌نیازها
- جلسه ۳۶: Dialog

## مدت زمان پیشنهادی
۴۰ دقیقه

## Clipboard در Main

```js
const { clipboard } = require("electron");

// Text
clipboard.writeText("Hello");
const text = clipboard.readText();

// HTML
clipboard.writeHTML("<b>Bold</b>");
const html = clipboard.readHTML();

// Image
clipboard.writeImage(nativeImage.createFromPath("img.png"));
const img = clipboard.readImage();

// Formats موجود
clipboard.availableFormats(); // ["text/plain", "text/html", ...]
```

## Clipboard در Renderer

```js
// Web API — بدون IPC!
await navigator.clipboard.writeText("Hello");
const text = await navigator.clipboard.readText();
```

## کد جلسه
`src/` — clipboard manager

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- `navigator.clipboard` فقط در secure context (https/localhost) کار می‌کند
- clipboard.readText() نیاز به permission دارد
- image clipboard در بعضی platformها محدود است

## جمع‌بندی
- clipboard = سیستم clipboard OS
- Web API در renderer ساده‌تر است
- main برای advanced formats
- جلسه بعد: Global Shortcut
