# جلسه ۸۰ — ASAR و Integrity

## اهداف یادگیری
- ASAR چیست و چرا استفاده می‌شود
- ساختار فایل `.asar`
- `asarUnpack` و `asar` CLI
- ASAR Integrity در Electron Fuses
- وقتی ASAR را disable کنیم

## پیش‌نیازها
- جلسه ۷۹: electron-builder config

## مدت زمان پیشنهادی
۴۰ دقیقه

## ASAR چیست؟

فرمت آرشیو Electron (Electron ASAR) — مثل ZIP ولی بدون compression، برای بسته‌بندی فایل‌های app:

```
resources/
├── app.asar          # همهٔ فایل‌های JS/HTML/CSS
└── app.asar.unpacked/ # فایل‌هایی که unpack شده‌اند
```

## چرا ASAR؟
- فایل‌های زیاد → یک فایل
- startup سریع‌تر (بدون decompress)
- جلوگیری از دستکاری آسان فایل‌ها
- path resolution مثل filesystem عادی

## ساخت و بررسی

```bash
# ساخت asar دستی
npx asar pack app/ app.asar

# لیست محتویات
npx asar list app.asar

# استخراج
npx asar extract app.asar output/

# extract یک فایل
npx asar extract-file app.asar index.js
```

## در electron-builder

```yaml
asar: true  # پیش‌فرض
asarUnpack:
  - "**/*.node"        # native modules باید unpack شوند
  - "**/better_sqlite3.node"
  - "resources/**/*"   # binary resources
```

## ASAR در کد

```js
// path به فایل داخل asar کار می‌کند مثل filesystem عادی
const dbPath = path.join(__dirname, "data", "app.db");
// اگر inside asar باشد، Electron آن را می‌خواند

// اما: نوشتن روی asar ممکن نیست!
// برای نوشتن باید به app.getPath('userData') بروید
```

## ASAR Integrity (Fuses)

```js
// @electron/fuses — در build config
const { flipFuses, FuseVersion, FuseV1Options } = require('@electron/fuses');

await flipFuses(path.join(appOutDir, 'electron.exe'), {
  version: FuseVersion.V1,
  [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
  [FuseV1Options.OnlyLoadAppFromAsar]: true,
});
```

- `EnableEmbeddedAsarIntegrityValidation` — checksum در binary چک می‌شود
- `OnlyLoadAppFromAsar` — فقط از asar لود می‌کند (بدون unpacked app/)

## کد جلسه
`src/` — پروژه با:
- `build-asar.js` — اسکریپت ساخت و بررسی asar
- `read-asar.js` — خواندن فایل از داخل asar در main process
- `electron-builder.yml` با asarUnpack

## نکات
- فایل‌های `.node` و DLL باید unpack شوند
- `__dirname` داخل asar به `app.asar/src/...` اشاره می‌کند
- برای update سازگار، asar را نگه دارید
- `OnlyLoadAppFromAsar` + integrity = بالاترین امنیت packaging

## جمع‌بندی
- ASAR = ZIP-like archive برای Electron apps
- `asarUnpack` برای native/binary files
- Fuses برای integrity validation
- جلسه بعد: NSIS/MSI ویندوز
