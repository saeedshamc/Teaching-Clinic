# پاسخ تمرین‌های جلسه ۱۲

## آسان

### ۱
```js
app.on("before-quit", () => {
  console.log("App is about to quit — saving...");
});
```

### ۲
```js
app.on("window-all-closed", () => {
  app.quit(); // بدون شرط platform
});
```

## متوسط

### ۳
```js
app.on("second-instance", () => {
  createWindow(); // باز کردن پنجره جدید
});
```

### ۴
```js
app.on("open-url", (event, url) => {
  event.preventDefault();
  const parsed = new URL(url);
  console.log(`Action: ${parsed.hostname}`);
  console.log(`Params: ${parsed.searchParams}`);
});
```

## سخت

### ۵
```js
class AppState {
  constructor(filePath) {
    this.filePath = filePath;
  }

  save(state) {
    fs.writeFileSync(this.filePath, JSON.stringify(state));
  }

  load() {
    try {
      return JSON.parse(fs.readFileSync(this.filePath, "utf8"));
    } catch {
      return {};
    }
  }
}

const state = new AppState("app-state.json");
app.on("before-quit", () => state.save({ windowBounds: mainWindow.getBounds() }));
app.whenReady().then(() => {
  const saved = state.load();
  createWindow(saved.windowBounds);
});
```

### ۶
```js
app.on("certificate-error", (event, webContents, url, error, certificate, callback) => {
  if (process.env.NODE_ENV === "development") {
    callback(true); // allow in dev
  } else {
    callback(false); // block in prod
  }
});
```
