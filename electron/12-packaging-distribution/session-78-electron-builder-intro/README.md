# جلسه ۷۸ — electron-builder مقدمه

## اهداف یادگیری
- electron-builder چیست و چرا Electron Forge با آن فرق دارد
- نصب و اولین build
- خروجی‌های ویندوز، مک و لینوکس
- ساختار پوشهٔ `dist/`

## پیش‌نیازها
- جلسه‌های ۱ تا ۷: Electron و پروژه‌های ساده

## مدت زمان پیشنهادی
۴۰ دقیقه

## electron-builder چیست؟

ابزار packaging برای Electron که فایل‌های اجرایی native برای هر پلتفرم تولید می‌کند:
- Windows: NSIS installer، MSI، portable EXE
- macOS: DMG، ZIP
- Linux: AppImage، deb، rpm، snap، flatpak

## نصب

```bash
npm install -D electron-builder
```

## اولین پیکربندی (`package.json`)

```json
{
  "name": "my-app",
  "version": "1.0.0",
  "main": "src/main/index.js",
  "build": {
    "appId": "com.example.myapp",
    "productName": "My App",
    "directories": {
      "output": "dist"
    },
    "files": [
      "src/**/*",
      "package.json"
    ]
  }
}
```

## Build

```bash
# همهٔ پلتفرم‌ها (روی هر OS فقط همان پلتفرم بیلد می‌شود)
npx electron-builder

# فقط ویندوز
npx electron-builder --win

# فقط مک
npx electron-builder --mac

# فقط لینوکس
npx electron-builder --linux
```

## خروجی (`dist/`)

```
dist/
├── MyApp Setup 1.0.0.exe      # NSIS installer
├── MyApp-1.0.0-x64.nsis.7z    # intermediate
├── MyApp Setup 1.0.0.exe.blockmap
└── builder-debug.yml
```

## نکات مهم
- `appId` باید globally unique باشد (reverse domain)
- `files` را دقیق تعریف کنید تا node_modules اضافی وارد نشود
- `npmRebuild` برای native modules
- روی macOS برای DMG باید `icon.icns` باشد
- Build روی هر OS فقط برای همان OS کار می‌کند (cross-build نیاز به CI دارد)

## کد جلسه
`src/` — یک اپ Electron ساده با `electron-builder` config آمادهٔ build.

## جمع‌بندی
- electron-builder → native installers برای هر پلتفرم
- `appId` + `productName` + `files` پایه‌ای‌ترین تنظیمات
- جلسه بعد: پیکربندی عمیق (icons, protocols, file associations)
