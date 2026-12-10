# جلسه ۸۱ — NSIS/MSI ویندوز

## اهداف یادگیری
- NSIS installer با electron-builder
- MSI با WiX
- Portable executable
- Windows-specific configuration
- Registry entries و uninstall

## پیش‌نیازها
- جلسه‌های ۷۸-۷۹: electron-builder و config

## مدت زمان پیشنهادی
۴۰ دقیقه

## NSIS چیست؟

Nullsoft Scriptable Install System — installer رایج ویندوز. electron-builder از NSIS برای ساخت installer استفاده می‌کند.

## پیکربندی NSIS

```yaml
win:
  target:
    - nsis
    - portable
    - msi

nsis:
  oneClick: false                    # false = allow user to choose install dir
  perMachine: false                  # true = install for all users (needs admin)
  allowToChangeInstallationDirectory: true
  allowElevation: true               # UAC prompt
  createDesktopShortcut: true
  createStartMenuShortcut: true
  shortcutName: My App
  uninstallDisplayName: My App
  installerIcon: build/icon.ico
  uninstallerIcon: build/icon.ico
  installerHeaderIcon: build/icon.ico
  license: build/license.txt
  artifactName: "${productName}-Setup-${version}.${ext}"
  include: build/installer.nsh       # custom NSIS script
  script: build/installer.nsh        # یا custom script
```

## MSI با WiX

```yaml
win:
  target:
    - msi

msi:
  # WiX configuration
  upgradeCode: "YOUR-GUID-HERE"
  manufacturer: "Your Company"
  banner: build/banner.bmp
  dialogImage: build/dialog.bmp
```

## Registry Entries

```nsis
; در installer.nsh
!macro customInstall
  WriteRegStr HKCU "Software\MyApp" "Version" "${VERSION}"
  WriteRegStr HKCU "Software\MyApp" "InstallPath" "$INSTDIR"
!macroend
```

## فایل‌های مهم NSIS

```
build/
├── installer.nsh    # custom NSIS hooks
├── installer.ico    # installer icon
└── license.txt      # license agreement
```

## کد جلسه
`src/` — پروژه با:
- `electron-builder.yml` با NSIS + MSI + portable targets
- `build/installer.nsh` — custom install/uninstall hooks
- `build/license.txt`
- icons (placeholder)

## نکات
- `oneClick: false` برای professional installer با wizard
- `perMachine: true` برای system-wide install (نیاز به admin)
- `artifactName` برای naming convention
- `include` برای NSIS macros سفارشی
- MSI برای enterprise deployment (Group Policy)

## جمع‌بندی
- NSIS = رایج‌ترین installer ویندوز
- MSI = enterprise-friendly
- Portable = بدون install، فقط run
- جلسه بعد: DMG مک
