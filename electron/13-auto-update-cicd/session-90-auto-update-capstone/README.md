# جلسه ۹۰ — Capstone: Auto-Update System کامل

## اهداف یادگیری
- ترکیب همهٔ تکنیک‌های auto-update
- Electron-updater + custom server + CI/CD
- Update channels (stable/beta)
- Rollback strategy
- Monitoring و analytics برای updates

## پیش‌نیازها
- جلسات ۸۶-۸۹: updater, server, CI, multi-OS

## مدت زمان پیشنهادی
۶۰ دقیقه

## پروژه کامل

یک سیستم auto-update کامل بسازید:

### ۱. Client App
- `electron-updater` با generic provider
- UI برای update status
- Channels: stable/beta
- Update check در startup + interval
- User confirmation قبل از install

### ۲. Update Server
- `server.js` — static file server
- `latest.yml` و `latest-mac.yml`
- Channel support (`/stable/`, `/beta/`)
- `publish-update.js` برای publish

### ۳. CI/CD
- GitHub Actions برای build هر ۳ OS
- Release workflow با tags
- Auto-publish به update server

## Update Channels

```js
// main.js
const channel = store.get("updateChannel") || "stable";
autoUpdater.setFeedURL({
  provider: "generic",
  url: `https://updates.example.com/myapp/${channel}/`,
});
```

## Rollback Strategy

- Keep previous version installer
- `autoUpdater` فقط forward می‌رود
- برای rollback: manual download + install
- یا: version pinning در server

## Monitoring

```js
autoUpdater.on("update-downloaded", (info) => {
  analytics.track("update_downloaded", {
    version: info.version,
    channel: updateChannel,
  });
});

autoUpdater.on("error", (err) => {
  analytics.track("update_error", { error: err.message });
});
```

## کد جلسه
`src/` — پروژه کامل با:
- `client/` — Electron app با auto-update
- `server/` — update server
- `.github/workflows/` — CI/CD
- `scripts/` — publish و release helpers

## جمع‌بندی
- این capstone فاز ۹ (بخش auto-update) را کامل می‌کند
- Legacy sessions بعدی
