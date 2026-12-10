# جلسه ۸۷ — سرور آپدیت

## اهداف یادگیری
- ساخت custom update server
- Generic provider برای electron-updater
-latest.yml/latest-mac.yml format
- Differential updates metadata
- S3/static hosting برای updates

## پیش‌نیازها
- جلسه ۸۶: electron-updater

## مدت زمان پیشنهادی
۴۵ دقیقه

## چرا Custom Update Server؟

- GitHub Releases برای private repos یا enterprise
- کنترل کامل بر update distribution
- Custom logic (A/B testing, staged rollout)
- CDN برای speed

## Generic Provider

```js
// در main process
autoUpdater.setFeedURL({
  provider: "generic",
  url: "https://updates.example.com/myapp/",
  channel: "latest", // یا "beta"
});
```

## ساختار فایل‌های Update Server

```
https://updates.example.com/myapp/
├── latest.yml          # Windows/Linux metadata
├── latest-mac.yml      # macOS metadata
├── MyApp-Setup-1.0.0.exe
├── MyApp-Setup-1.0.0.exe.blockmap
├── MyApp-1.0.0-mac.zip
├── MyApp-1.0.0-mac.zip.blockmap
└── beta/
    ├── latest.yml
    └── ...
```

## latest.yml Format

```yaml
version: 1.0.1
files:
  - url: MyApp-Setup-1.0.1.exe
    sha512: BASE64_ENCODED_SHA512
    size: 12345678
path: MyApp-Setup-1.0.1.exe
sha512: BASE64_ENCODED_SHA512
releaseDate: '2025-01-15T10:30:00.000Z'
```

## latest-mac.yml Format

```yaml
version: 1.0.1
files:
  - url: MyApp-1.0.1-mac.zip
    sha512: BASE64_ENCODED_SHA512
    size: 23456789
path: MyApp-1.0.1-mac.zip
sha512: BASE64_ENCODED_SHA512
releaseDate: '2025-01-15T10:30:00.000Z'
```

## Blockmap Files

- برای differential updates
- electron-builder به‌صورت خودکار تولید می‌کند
- بدون blockmap → full download هر بار

## ساخت Update Server با Node.js

```js
// server.js — simple static file server for updates
const http = require("http");
const fs = require("fs");
const path = require("path");

const UPDATES_DIR = path.join(__dirname, "updates");
const PORT = 3000;

const server = http.createServer((req, res) => {
  const urlPath = req.url === "/" ? "/latest.yml" : req.url;
  const filePath = path.join(UPDATES_DIR, urlPath);

  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }

  const ext = path.extname(filePath);
  const mimeTypes = {
    ".yml": "text/yaml",
    ".yaml": "text/yaml",
    ".exe": "application/octet-stream",
    ".zip": "application/zip",
    ".dmg": "application/x-apple-diskimage",
    ".AppImage": "application/octet-stream",
    ".blockmap": "application/octet-stream",
  };

  res.writeHead(200, {
    "Content-Type": mimeTypes[ext] || "application/octet-stream",
    "Access-Control-Allow-Origin": "*",
  });

  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  console.log(`Update server running on http://localhost:${PORT}`);
});
```

## کد جلسه
`src/` — پروژه با:
- `server.js` — static file server برای updates
- `client/main.js` — autoUpdater با generic provider
- `updates/` — نمونه فایل‌های update
- `scripts/publish-update.js` — اسکریپت publish

## نکات
- `latest.yml` باید در root update server باشد
- `sha512` و `size` باید دقیق باشند
- CORS headers برای web-based updates
- HTTPS الزامی برای production
- Version comparison: semver

## جمع‌بندی
- Generic provider = full control بر update server
- `latest.yml` = metadata برای autoUpdater
- Blockmap = differential updates
- جلسه بعد: GitHub Actions CI
