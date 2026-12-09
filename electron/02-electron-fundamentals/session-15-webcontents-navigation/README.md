# جلسه ۱۵ — webContents و Navigation Events

## اهداف یادگیری
- `webContents` چیست و چه APIهایی دارد
- رویدادهای navigation: `will-navigate`, `did-navigate`, `did-fail-load`
- `loadURL` در برابر `loadFile`
- جلوگیری از navigation نامجاز
- `new-window` و باز کردن لینک‌های خارجی
- `setWindowOpenHandler`

## پیش‌نیازها
- جلسه ۱۴: Process Model

## مدت زمان پیشنهادی
۵۵ دقیقه

## webContents چیست؟

هر `BrowserWindow` یک `webContents` دارد که مرورگر واقعی است — مثل تب کروم. همهٔ ناوبری، DOM، دانلود و رویدادها از طریق آن کنترل می‌شود.

```js
const { BrowserWindow } = require("electron");
const win = new BrowserWindow();
const wc = win.webContents; // شیء webContents
```

## رویدادهای Navigation

| رویداد | چه زمانی |
|---|---|
| `will-navigate` | قبل از navigation (قابل prevent) |
| `did-start-navigation` | شروع ناوبری |
| `did-navigate` | ناوبری موفق |
| `did-navigate-in-page` | تغییر hash/SPA route |
| `did-fail-load` | شکست لود |
| `page-title-updated` | تغییر title |
| `dom-ready` | DOM آماده شد |

## کنترل Navigation

```js
win.webContents.on("will-navigate", (event, url) => {
  // فقط domainهای مجاز
  if (!url.startsWith("https://myapp.com")) {
    event.preventDefault();
    console.log("Blocked navigation to:", url);
  }
});
```

## لینک‌های خارجی

```js
win.webContents.setWindowOpenHandler(({ url }) => {
  // باز کردن در مرورگر سیستم به‌جای پنجره جدید
  require("electron").shell.openExternal(url);
  return { action: "deny" };
});
```

## loadURL vs loadFile

```js
win.loadFile("index.html");   // فایل محلی
win.loadURL("https://...");   // URL ریموت
win.loadURL("data:text/html,..."); // داده inline
```

## کد جلسه
`src/main.js` — navigation logging + security
`src/preload.js` — navigation API
`src/renderer.js` — UI برای تست navigation

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- فراموش کردن `event.preventDefault()` در `will-navigate`
- باز کردن لینک خارجی در پنجرهٔ Electron به‌جای مرورگر سیستم
- `did-navigate` برای SPA کار نمی‌کند — از `did-navigate-in-page` استفاده کنید

## جمع‌بندی
- webContents = مرورگر داخل هر پنجره
- `will-navigate` برای کنترل و امنیت
- `setWindowOpenHandler` برای لینک‌های خارجی
- جلسه بعد: Session و Partition
