# جلسه ۹۳ — Legacy: electron-packager و مهاجرت

## اهداف یادگیری
- electron-packager چیست و چرا منسوخ شد
- تفاوت با electron-builder
- مهاجرت از packager به builder
- نسخه‌های Electron و breaking changes
- Migration strategy

## پیش‌نیازها
- جلسه‌های ۷۸-۸۵: electron-builder
- جلسه‌های ۹۱-۹۲: legacy patterns

## مدت زمان پیشنهادی
۴۵ دقیقه

## electron-packager چیست؟

ابزار قدیمی برای packaging Electron apps — فقط unpacked output می‌دهد، بدون installer.

```bash
# OLD
npx electron-packager . MyApp --platform=win32 --arch=x64
```

خروجی:
```
MyApp-win32-x64/
├── MyApp.exe
├── resources/
│   └── app.asar
└── ...
```

## چرا منسوخ شد؟

- **فقط unpacked** — installer نمی‌سازد
- **بدون auto-update** — electron-updater نیاز به latest.yml دارد
- **بدون signing** — باید دستی sign کنید
- **بدون icons** — باید دستی تنظیم کنید
- **electron-builder** جایگزین کامل است

## Migration به electron-builder

### package.json changes

```json
// OLD
"scripts": {
  "dist": "electron-packager . MyApp --platform=win32 --arch=x64"
}

// NEW
"scripts": {
  "dist": "electron-builder"
}
```

### electron-builder.yml

```yaml
appId: com.example.myapp
productName: MyApp
directories:
  output: dist
files:
  - "src/**/*"
  - "package.json"
win:
  target: nsis
mac:
  target: dmg
linux:
  target: AppImage
```

## Breaking Changes در Electron

| Version | Change | Impact |
|---------|--------|--------|
| 12 | `remote` module removed | Migration to IPC |
| 14 | `enableRemoteModule` removed | Already broken |
| 15 | `app.getAppPath()` changes | Path resolution |
| 17 | `BrowserWindow` options | Some deprecated |
| 20 | `session` API changes | Permission handlers |
| 22 | `contextBridge` improvements | Better isolation |
| 25 | `webContents` changes | Navigation events |
| 28 | `nativeTheme` updates | Theme handling |

## Migration Strategy

1. **Audit**: `npm ls electron` → check version
2. **Update**: `npm install electron@latest`
3. **Test**: run app, check for deprecation warnings
4. **Fix**: update deprecated APIs
5. **Package**: switch from packager to builder

## کد جلسه
`src/` — پروژه با:
- `legacy/` — electron-packager config
- `modern/` — electron-builder config
- `migration-guide.md` — step-by-step

## نکات
- electron-packager هنوز برای simple unpacked output کار می‌کند
- برای production از electron-builder استفاده کنید
- `latest.yml` برای auto-update فقط با builder کار می‌کند
- migration معمولاً ساده است — config changes

## جمع‌بندی
- packager = old, builder = new
- Migration = config + scripts
- Breaking changes = check release notes
- جلسه بعد: Breaking Changes عمیق
