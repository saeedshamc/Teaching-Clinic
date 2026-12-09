# جلسه ۲۵ — HTML/CSS در Renderer

## اهداف یادگیری
- Renderer یک مرورگر کامل Chromium است
- HTML/CSS/JS محلی بدون build step
- `loadFile` با query params
- CSS پیشرفته: variables، grid، flexbox، dark theme
- inline vs external resources
- `webSecurity` و CSP پایه

## پیش‌نیازها
- جلسه ۲۴: امنیت IPC

## مدت زمان پیشنهادی
۴۵ دقیقه

## Renderer = مرورگر کامل

هر Renderer یک نمونهٔ Chromium است — HTML5 کامل، CSS3، ES2020+، Web APIs (fetch، canvas، webgl، indexedDB). نیازی به build step نیست.

## loadFile با query

```js
win.loadFile("index.html", { query: { theme: "dark", lang: "fa" } });
// در renderer: new URLSearchParams(location.search).get("theme")
```

## CSS Variables

```css
:root {
  --bg: #1e1e2e;
  --fg: #cdd6f4;
  --accent: #89b4fa;
}
[data-theme="light"] {
  --bg: #eff1f5;
  --fg: #4c4f69;
}
```

## محدودیت‌های Renderer

| دارد | ندارد (با تنظیمات امن) |
|---|---|
| DOM، CSS، fetch | `require()` مستقیم |
| localStorage، IndexedDB | دسترسی به fs |
| Web Workers، Canvas | دسترسی به main APIs |

## کد جلسه
`src/` — اپ UI با CSS کامل (dashboard-style)

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- فرض اینکه renderer به Node دسترسی دارد
- مسیر نسبی CSS که با loadFile کار نمی‌کند → `./style.css` OK، `/style.css` نه
- فراموش کردن `<base>` یا مسیر درست برای assets

## جمع‌بندی
- Renderer = Chromium کامل
- بدون build step کار می‌کند
- CSS variables برای theming
- جلسه بعد: Vite در Electron
