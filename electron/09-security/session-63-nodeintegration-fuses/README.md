# جلسه ۶۳ — nodeIntegration، Fuses و سخت‌سازی نهایی

## اهداف یادگیری
- وضعیت فعلی `nodeIntegration` و چرا باید همیشه false باشد
- Electron Fuses چیست و چه کاری می‌کند
- `@electron/fuses` برای flip کردن fuseها در build
- `runAsNode`، `enableCookieEncryption`، `onlyLoadAppFromAsar` و بقیه
- چک‌لیست امنیتی کامل برای production

## پیش‌نیازها
- جلسات ۶۱ و ۶۲

## مدت زمان پیشنهادی
۵۰ دقیقه

## nodeIntegration: تاریخچه

- **قدیمی:** `nodeIntegration: true` — renderer به تمام Node APIs دسترسی داشت. هر XSS = RCE.
- **Electron 5:** پیش‌فرض به `false` تغییر کرد.
- **الان:** همیشه `false`. اگر نیاز به Node در renderer دارید، از preload + contextBridge استفاده کنید.

```js
// همیشه این:
webPreferences: {
  nodeIntegration: false,
  contextIsolation: true,
  sandbox: true,
}
```

## Electron Fuses

Fuses سوئیچ‌های compile-time هستند که در binary نهایی Electron flip می‌شوند تا قابلیت‌های خطرناک را در سطح binary غیرفعال کنند — حتی اگر کسی `webPreferences` را دستکاری کند.

| Fuse | پیش‌فرض | کاربرد |
|---|---|---|
| `RunAsNode` | ON | اجازه `ELECTRON_RUN_AS_NODE=1` — باید OFF شود تا نتوان Electron را به Node تبدیل کرد |
| `EnableCookieEncryption` | ON | رمزنگاری cookieها با OS keychain |
| `EnableNodeOptionsEnvironmentVariable` | ON | `NODE_OPTIONS` می‌تواند flags injection کند — OFF کنید |
| `EnableNodeCliInspectArguments` | ON | `--inspect` debugging از راه دور — OFF برای production |
| `EnableEmbeddedAsarIntegrityValidation` | OFF | اعتبارسنجی integrity فایل asar — ON برای production |
| `OnlyLoadAppFromAsar` | OFF | فقط اجازه load از asar — ON برای production |
| `LoadBrowserProcessSpecificV8Snapshot` | OFF | V8 snapshot مخصوص browser process — ON |
| `GrantFileProtocolExtraPrivileges` | ON | `file://` می‌تواند XMLHttpRequest/fetch کند — OFF اگر لازم نیست |

## استفاده از @electron/fuses

```bash
npm install --save-dev @electron/fuses
```

```js
// fuse.js — بعد از pack، قبل از dist
const { flipFuses, FuseVersion, FuseV1Options } = require("@electron/fuses");
const path = require("path");

await flipFuses(
  path.join("dist", "win-unpacked", "YourApp.exe"),
  {
    version: FuseVersion.V1,
    [FuseV1Options.RunAsNode]: false,
    [FuseV1Options.EnableCookieEncryption]: true,
    [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
    [FuseV1Options.EnableNodeCliInspectArguments]: false,
    [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
    [FuseV1Options.OnlyLoadAppFromAsar]: true,
    [FuseV1Options.LoadBrowserProcessSpecificV8Snapshot]: true,
    [FuseV1Options.GrantFileProtocolExtraPrivileges]: false,
  }
);
```

## چک‌لیست امنیتی production

```js
// webPreferences — هر پنجره
{
  contextIsolation: true,
  nodeIntegration: false,
  sandbox: true,
  webSecurity: true,
  allowRunningInsecureContent: false,
  experimentalFeatures: false,
  enableBlinkFeatures: "",  // خالی = همهٔ blink features غیرفعال
}
```

- CSP فعال (جلسهٔ ۶۲)
- Permissions Policy فعال
- Fuses flipped در build
- Code signing
- Dependencies audit (`npm audit`)
- No `remote` module (حذف شده از Electron)
- No `webview` tag مگر لازم
- `will-navigate` handler برای جلوگیری از navigation ناخواسته

## کد جلسه
`src/` — یک `fuse.js` script + `secure-window.js` که webPreferences کامل را نشان می‌دهد + README با چک‌لیست.

## نکات امنیتی
- Fuses فقط روی **packaged app** کار می‌کنند — در dev mode flip نمی‌شوند
- `OnlyLoadAppFromAsar` نیازمند این است که همهٔ فایل‌ها در asar باشند
- `GrantFileProtocolExtraPrivileges: false` ممکن است بعضی localStorage/file APIها را بشکند — تست کنید
- Fuses را در CI/CD pipeline بعد از build و قبل از sign اجرا کنید

## خطاهای رایج
- `fuse.js` قبل از pack اجرا می‌شود → exe هنوز وجود ندارد؛ بعد از `electron-builder` اجرا کنید
- `OnlyLoadAppFromAsar` + فایل‌های loose → app crash؛ همه را در asar بگذارید
- `EnableNodeOptionsEnvironmentVariable: false` → اگر `NODE_OPTIONS` لازم دارید fail می‌شود
- Fuses را روی dev executable flip کنید → dev mode خراب می‌شود

## جمع‌بندی
- `nodeIntegration: false` همیشه
- Fuses آخرین خط دفاع هستند — بعد از همهٔ لایه‌های دیگر
- چک‌لیست کامل را در CI اعمال کنید
- جلسه بعد: محتوای ریموت (remote content)
