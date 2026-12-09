# پاسخ تمرین‌های جلسه ۱۱

## آسان

### ۱
```js
titleBarStyle: "hiddenInset",  // فقط مک — title bar پنهان با inset
```

### ۲
```js
transparent: true,
backgroundColor: "#00000000",  // یا حذف backgroundColor
// توجه: transparent روی لینوکس ممکن است کار نکند
```

## متوسط

### ۳
```js
const alwaysOnTop = new BrowserWindow({
  alwaysOnTop: true,
  width: 400,
  height: 300,
});
```

### ۴
```js
const kiosk = new BrowserWindow({
  kiosk: true,
  fullscreen: true,
});
// خروج: Ctrl+Alt+Esc (ویندوز) یا Cmd+Opt+Esc (مک)
```

## سخت

### ۵
```js
const count = await mainWindow.webContents.executeJavaScript(
  "document.querySelectorAll('button').length"
);
console.log(`Buttons: ${count}`);
```

### ۶
```js
class WindowManager {
  constructor() {
    this.windows = new Map();
  }

  create(id, options = {}) {
    const win = new BrowserWindow(options);
    this.windows.set(id, win);
    win.on("closed", () => this.windows.delete(id));
    return win;
  }

  get(id) { return this.windows.get(id); }
  close(id) { this.windows.get(id)?.close(); }
  focus(id) { this.windows.get(id)?.focus(); }
  list() { return Array.from(this.windows.keys()); }
}
```
