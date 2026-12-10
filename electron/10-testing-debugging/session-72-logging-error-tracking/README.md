# جلسه ۷۲ — Logging و Error Tracking

## اهداف یادگیری
- ساختار logging حرفه‌ای (levels, context, structured)
- `electron-log` برای rotated file logging
- Sentry برای error tracking
- custom logger با IPC forwarding
- log retention و privacy
- crash reporting

## پیش‌نیازها
- جلسه ۷۱: Debugging

## مدت زمان پیشنهادی
۵۰ دقیقه

## چرا electron-log؟

- لاگ‌ها را در فایل می‌نویسد (نه فقط console)
- rotation خودکار
- در packaged app کار می‌کند
- renderer و main هر دو پشتیبانی می‌کند

```bash
npm install electron-log
```

```js
// main.js
const log = require("electron-log");
log.info("App started");
log.error("Something failed", error);
log.transports.file.level = "info";
log.transports.console.level = "debug"; // dev only
```

## Logger سفارشی

```js
// services/logger.js
const fs = require("fs");
const path = require("path");

const LEVELS = { debug: 0, info: 1, warn: 2, error: 3 };
let minLevel = LEVELS.info;

function log(level, ...args) {
  if (LEVELS[level] < minLevel) return;
  const entry = {
    ts: new Date().toISOString(),
    level,
    pid: process.pid,
    msg: args.map(a => typeof a === "object" ? JSON.stringify(a) : String(a)).join(" "),
  };
  const line = JSON.stringify(entry);
  console.log(line);
  // append to file (async)
  fs.appendFile(logPath(), line + "\n", () => {});
}

function logPath() {
  return path.join(app.getPath("logs"), "app.log");
}

module.exports = {
  debug: (...a) => log("debug", ...a),
  info: (...a) => log("info", ...a),
  warn: (...a) => log("warn", ...a),
  error: (...a) => log("error", ...a),
  setLevel: (l) => { minLevel = LEVELS[l] || LEVELS.info; },
};
```

## Renderer → Main logging

```js
// preload.js
const origError = console.error;
console.error = (...args) => {
  ipcRenderer.send("log:renderer", { level: "error", args });
  origError(...args);
};
```

```js
// main.js
ipcMain.on("log:renderer", (_e, { level, args }) => {
  logger[level]("[renderer]", ...args);
});
```

## Sentry برای Error Tracking

```bash
npm install @sentry/electron
```

```js
// main.js
const Sentry = require("@sentry/electron/main");

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: app.isPackaged ? "production" : "development",
  beforeSend(event) {
    // حذف اطلاعات حساس
    delete event.user;
    return event;
  },
});
```

```js
// preload.js
const Sentry = require("@sentry/electron/renderer");
Sentry.init({ dsn: "..." });
```

## کد جلسه
`src/` — اپی با:
- `services/logger.js` — custom structured logger
- `services/error-tracker.js` — Sentry wrapper (mock در dev)
- IPC برای log از renderer
- UI برای مشاهده لاگ‌ها

## نکات امنیتی و privacy
- هرگز passwords، tokens، personal data را لاگ نکنید
- `beforeSend` در Sentry برای sanitize
- log files را در `app.getPath('logs')` نگه دارید — OS-managed
- log rotation برای جلوگیری از disk پر شدن

## خطاهای رایج
- `electron-log` در sandbox renderer کار نمی‌کند → از IPC forwarding استفاده کنید
- Sentry DSN در client-side → public است؛ rate limiting و beforeSend لازم است
- log files بدون rotation → disk پر می‌شود
- structured logs بدون schema → parsing سخت

## جمع‌بندی
- electron-log برای simple file logging
- custom logger برای structured logs
- Sentry برای production error tracking
- privacy-first: sanitize قبل از send
- جلسه بعد: Testing Capstone
