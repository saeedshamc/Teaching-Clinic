# جلسه ۷۹ — electron-builder پیکربندی عمیق

## اهداف یادگیری
- پیکربندی کامل `build` در package.json یا `electron-builder.yml`
- Icons برای هر پلتفرم
- File associations و protocols
- Extra resources و native modules
- `afterPack`/`afterSign` hooks
- Differential updates metadata

## پیش‌نیازها
- جلسه ۷۸: electron-builder مقدمه

## مدت زمان پیشنهادی
۵۰ دقیقه

## پیکربندی کامل

```yaml
# electron-builder.yml
appId: com.example.myapp
productName: My App
copyright: Copyright © 2025

directories:
  output: dist
  buildResources: build

files:
  - "src/**/*"
  - "package.json"
  - "!**/*.map"
  - "!**/*.ts"

extraResources:
  - from: "resources/"
    to: "resources/"
    filter: ["**/*"]

asar: true
asarUnpack:
  - "**/*.node"
  - "**/better_sqlite3.node"

npmRebuild: true
nodeGypRebuild: false

publish:
  provider: github
  owner: myorg
  repo: myapp
```

## Icons

```yaml
# ویندوز: build/icon.ico (256x256, multi-size)
# مک: build/icon.icns (یا icon.iconset → iconutil)
# لینوکس: build/icons/256x256.png + build/icons/icon.svg
linux:
  icon: build/icons
  category: Utility
  maintainer: "Name <email>"
```

## File Associations

```yaml
fileAssociations:
  - ext: md
    name: Markdown Document
    role: Editor
    icon: build/icons/md-icon.png
```

## Protocols

```yaml
protocols:
  - name: MyApp Protocol
    schemes: [myapp]
```

## Windows-specific

```yaml
win:
  target:
    - target: nsis
      arch: [x64, arm64]
    - target: msi
  artifactName: "${productName}-${version}-${arch}.${ext}"
  icon: build/icon.ico
  legalTrademarks: "My Company"

nsis:
  oneClick: false
  perMachine: false
  allowToChangeInstallationDirectory: true
  createDesktopShortcut: true
  createStartMenuShortcut: true
  shortcutName: My App
```

## macOS-specific

```yaml
mac:
  target: [dmg, zip]
  category: public.app-category.productivity
  icon: build/icon.icns
  hardenedRuntime: true
  gatekeeperAssess: false
  entitlements: build/entitlements.mac.plist
  entitlementsInherit: build/entitlements.mac.plist
```

## Linux-specific

```yaml
linux:
  target: [AppImage, deb, rpm]
  maintainer: "Name <email>"
  vendor: My Company
  synopsis: Short description
  description: Long description
  category: Utility
  icon: build/icons
```

## Hooks

```js
// afterPack.js — بعد از pack، قبل از sign
exports.default = async (context) => {
  console.log('After pack:', context.appOutDir);
  // کپی فایل‌های اضافی، patch کردن binary و غیره
};

// بعد از sign — برای notarization یا custom signing
exports.default = async (context) => {
  // context.file = path to signed binary
};
```

```yaml
# در config
afterPack: build/afterPack.js
afterSign: build/afterSign.js
```

## کد جلسه
`src/` — پروژه با `electron-builder.yml` کامل شامل:
- icons (placeholder SVG/PNG)
- fileAssociations
- protocols
- hooks نمونه
- extraResources

## نکات
- `asarUnpack` برای `.node` files و native binaries
- `npmRebuild: true` برای rebuild native modules در Electron ABI
- `artifactName` برای naming convention
- `publish` config برای auto-update (جلسه‌های بعدی)

## جمع‌بندی
- yml تمیزتر از package.json برای config پیچیده
- هر پلتفرم section اختصاصی دارد
- hooks برای customization پیشرفته
- جلسه بعد: ASAR و Integrity
