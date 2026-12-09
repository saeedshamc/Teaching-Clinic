# جلسه ۴۱ — Protocol و Deep Link

## اهداف یادگیری
- `app.setAsDefaultProtocolClient` برای custom protocol
- `open-url` event در macOS
- `second-instance` برای Windows/Linux
- deep link handling (`myapp://path?param=value`)
- protocol registration در installer
- security considerations برای deep links

## پیش‌نیازها
- جلسه ۴۰: Shell و Utility

## مدت زمان پیشنهادی
۵۰ دقیقه

## ثبت Protocol

```js
// در main — قبل از app ready
if (process.defaultApp) {
  if (process.argv.length >= 2) {
    app.setAsDefaultProtocolClient("myapp", process.execPath, [path.resolve(process.argv[1])]);
  }
} else {
  app.setAsDefaultProtocolClient("myapp");
}
```

## دریافت Deep Link

### macOS

```js
app.on("open-url", (event, url) => {
  event.preventDefault();
  handleDeepLink(url);
});
```

### Windows/Linux

```js
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", (event, argv) => {
    // URL در argv است
    const url = argv.find(arg => arg.startsWith("myapp://"));
    if (url) handleDeepLink(url);
  });
}
```

## Parsing Deep Link

```js
function handleDeepLink(url) {
  // myapp://open/file?path=/docs/readme.txt
  const parsed = new URL(url);
  const action = parsed.hostname; // "open"
  const params = Object.fromEntries(parsed.searchParams);
  console.log({ action, params });
}
```

## کد جلسه
`src/` — اپ با deep link support

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- `setAsDefaultProtocolClient` قبل از app ready
- single instance lock نگرفته → deep link به instance جدید می‌رود
- URL parsing بدون validation → security risk

## جمع‌بندی
- custom protocol برای deep linking
- open-url (macOS) + second-instance (Win/Linux)
- single instance lock برای routing
- جلسه بعد: مدیریت چند پنجره
