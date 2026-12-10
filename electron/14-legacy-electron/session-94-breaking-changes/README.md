# جلسه ۹۴ — Breaking Changes در Electron

## اهداف یادگیری
- مهم‌ترین breaking changes در نسخه‌های مختلف Electron
- `remote` module removal
- `BrowserWindow` API changes
- `session` و permission changes
- `contextBridge` improvements
- Migration strategy برای هر نسخه

## پیش‌نیازها
- جلسه‌های ۹۱-۹۳: legacy patterns
- آشنایی با Electron APIs

## مدت زمان پیشنهادی
۵۰ دقیقه

## Electron Version Timeline

| Version | Year | Key Changes |
|---------|------|-------------|
| 12 | 2021 | `remote` module removed |
| 14 | 2022 | `enableRemoteModule` removed, `app.getAppPath()` changes |
| 15 | 2022 | `BrowserWindow` options deprecated |
| 17 | 2023 | `session` permission handlers required |
| 20 | 2023 | `webContents` navigation changes |
| 22 | 2024 | `contextBridge` improvements, `nativeTheme` updates |
| 25 | 2024 | `utilityProcess` stable, `webContentsView` |
| 28 | 2025 | Latest stable |

## Breaking Changes جزئیات

### Electron 12 — remote module removed

```js
// OLD (broken)
const { remote } = require("electron");

// NEW
const { ipcRenderer } = require("electron");
const result = await ipcRenderer.invoke("channel");
```

### Electron 14 — enableRemoteModule removed

```js
// OLD (broken)
webPreferences: {
  enableRemoteModule: true, // REMOVED
}

// NEW — use IPC instead
```

### Electron 15 — BrowserWindow options

```js
// OLD (deprecated)
new BrowserWindow({
  webPreferences: {
    nodeIntegration: true, // deprecated
    contextIsolation: false, // deprecated
  }
});

// NEW
new BrowserWindow({
  webPreferences: {
    preload: path.join(__dirname, "preload.js"),
    contextIsolation: true,
    nodeIntegration: false,
    sandbox: true,
  }
});
```

### Electron 17 — session permissions

```js
// NEW — must handle permission requests
session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
  // permission: 'media', 'geolocation', 'notifications', etc.
  callback(permission === "notifications"); // allow/deny
});
```

### Electron 20 — navigation changes

```js
// OLD
win.webContents.on("will-navigate", (event, url) => {
  event.preventDefault();
});

// NEW — same but more events
win.webContents.on("will-navigate", (event, url) => {
  if (!url.startsWith("https://trusted.com")) {
    event.preventDefault();
  }
});
```

### Electron 22 — contextBridge improvements

```js
// IMPROVED — better type safety and isolation
contextBridge.exposeInMainWorld("api", {
  // Functions are automatically bound
  getData: () => ipcRenderer.invoke("get-data"),
  // Objects are deeply frozen
  config: Object.freeze({ theme: "dark" }),
});
```

### Electron 25 — utilityProcess stable

```js
// NEW — stable utilityProcess API
const { utilityProcess } = require("electron");
const child = utilityProcess.fork(path.join(__dirname, "worker.js"));
child.postMessage({ type: "start" });
child.on("message", (msg) => console.log(msg));
```

## Migration Checklist

- [ ] Check Electron version in package.json
- [ ] Read release notes for breaking changes
- [ ] Update deprecated APIs
- [ ] Test all IPC channels
- [ ] Verify security settings
- [ ] Test on all platforms
- [ ] Update electron-builder config

## کد جلسه
`src/` — پروژه با:
- `check-version.js` — script برای check کردن version
- `migrate.js` — helper برای migration
- `breaking-changes.md` — comprehensive list

## نکات
- همیشه آخرین stable version را استفاده کنید
- Release notes را قبل از upgrade بخوانید
- `npm outdated` برای check کردن updates
- Test suite برای regression detection
- Gradual migration برای large apps

## جمع‌بندی
- Electron سریع evolve می‌کند
- Breaking changes در major versions
- Migration = read notes + update code + test
- Security improvements در هر نسخه
- فاز بعدی: Advanced Topics و Capstone Projects
