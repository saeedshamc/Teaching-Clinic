# جلسه ۸۶ — electron-updater مبانی

## اهداف یادگیری
- electron-updater چیست و چطور کار می‌کند
- نصب و پیکربندی
- Check for updates و download
- Update flow: check → download → install
- Differential updates
- Auto-update vs manual update

## پیش‌نیازها
- جلسه ۸۵: Packaging و release pipeline

## مدت زمان پیشنهادی
۴۵ دقیقه

## electron-updater چیست؟

پکیج رسمی Electron برای auto-update. از `electron-builder` برای publish استفاده می‌کند و روی هر پلتفرم native update mechanism دارد:

- **Windows**: NSIS installer differential update
- **macOS**: ZIP differential update
- **Linux**: AppImage (full replace) یا deb/rpm (package manager)

## نصب

```bash
npm install electron-updater
```

## پیکربندی

```js
// main.js
const { autoUpdater } = require("electron-updater");

// Configure update server (or use publish config from electron-builder)
autoUpdater.setFeedURL({
  provider: "github",
  owner: "yourorg",
  repo: "yourapp",
});

// Events
autoUpdater.on("checking-for-update", () => {
  console.log("Checking for update...");
});

autoUpdater.on("update-available", (info) => {
  console.log("Update available:", info.version);
});

autoUpdater.on("update-not-available", (info) => {
  console.log("No update available");
});

autoUpdater.on("download-progress", (progress) => {
  console.log(`Download: ${progress.percent.toFixed(1)}%`);
});

autoUpdater.on("update-downloaded", (info) => {
  console.log("Update downloaded, will install on quit");
  // یا فوراً نصب کن:
  // autoUpdater.quitAndInstall();
});

autoUpdater.on("error", (err) => {
  console.error("Update error:", err.message);
});

// Check for updates
autoUpdater.checkForUpdates();
```

## Flow کامل

```js
async function checkAndUpdate() {
  try {
    const result = await autoUpdater.checkForUpdates();
    if (result?.updateInfo) {
      // User'e بگو update موجود است
      // بعد download:
      await autoUpdater.downloadUpdate();
      // بعد install:
      autoUpdater.quitAndInstall();
    }
  } catch (err) {
    console.error("Update failed:", err);
  }
}
```

## نکات مهم
- فقط در packaged app کار می‌کند (نه dev mode)
- `latest.yml` / `latest-mac.yml` از electron-builder publish config می‌آید
- `quitAndInstall()` → app quit و installer اجرا می‌شود
- Differential updates: فقط changed files download می‌شوند
- `autoUpdater.autoDownload = false` برای manual control

## کد جلسه
`src/` — پروژه با:
- `main.js` — autoUpdater با همهٔ events
- `preload.js` — IPC برای update status
- `renderer/` — UI برای نمایش update status

## جمع‌بندی
- electron-updater = automatic updates برای Electron
- check → download → install flow
- publish config در electron-builder.yml مهم است
- جلسه بعد: custom update server
