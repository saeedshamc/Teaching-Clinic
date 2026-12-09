# جلسه ۱۶ — Session، Partition و چند پنجره

## اهداف یادگیری
- `session` در Electron چیست (مانند پروفایل مرورگر)
- `partition` برای جداسازی cookie/storage
- `persist:` برای ذخیرهٔ دائمی session
- ساخت چند BrowserWindow
- مدیریت پنجره‌ها با Map
- Broadcast به همهٔ پنجرها

## پیش‌نیازها
- جلسه ۱۵: webContents

## مدت زمان پیشنهادی
۵۰ دقیقه

## Session چیست؟

`session` = یک پروفایل مستقل مرورگر: cookieها، cache، localStorage، IndexedDB. هر `BrowserWindow` می‌تواند session متفاوت داشته باشد.

```js
const { session } = require("electron");
const defaultSession = session.defaultSession;
```

## Partition

`partition` در `webPreferences` session را انتخاب می‌کند:

| مقدار | رفتار |
|---|---|
| (خالی) | session پیش‌فرض |
| `persist:myapp` | session دائمی در دیسک |
| `myapp-temp` | session موقت (حافظه) |

```js
new BrowserWindow({
  webPreferences: {
    partition: "persist:user1", // cookieها روی دیسک ذخیره می‌شوند
  },
});
```

## چند پنجره

```js
const windows = new Map();

function createWindow(id, title) {
  const win = new BrowserWindow({ width: 800, height: 600, title });
  win.loadFile("index.html");
  windows.set(id, win);
  win.on("closed", () => windows.delete(id));
  return win;
}
```

## Broadcast به همهٔ پنجرها

```js
function broadcast(channel, data) {
  for (const win of BrowserWindow.getAllWindows()) {
    win.webContents.send(channel, data);
  }
}
```

## کد جلسه
`src/main.js` — چند پنجره با partitionهای متفاوت
`src/index.html` + `src/renderer.js`

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- فکر کردن partition=memory؛ بدون `persist:` داده‌ها در RAM است
- نشت پنجره‌ها با نگه‌داشتن reference در Map بعد از close
- فرض اینکه localStorage بین partitionها share می‌شود (نمی‌شود)

## جمع‌بندی
- session = پروفایل مستقل (cookies/cache/storage)
- `persist:` برای ذخیرهٔ دائمی
- Map برای مدیریت چند پنجره
- `getAllWindows()` برای broadcast
- جلسه بعد: مرور + Capstone مبانی
