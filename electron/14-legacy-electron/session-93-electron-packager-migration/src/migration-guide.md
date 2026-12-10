# Migration Guide: electron-packager → electron-builder

## Step 1: Install electron-builder

```bash
npm install -D electron-builder
npm uninstall electron-packager
```

## Step 2: Update package.json

```json
// Remove packager script
"scripts": {
  "dist": "electron-builder"
}
```

## Step 3: Create electron-builder.yml

```yaml
appId: com.yourcompany.yourapp
productName: YourApp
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

## Step 4: Update icons

```
build/
├── icon.ico      # Windows (256x256)
├── icon.icns     # macOS
└── icons/        # Linux
    ├── 16x16.png
    ├── 32x32.png
    ├── 48x48.png
    ├── 64x64.png
    ├── 128x128.png
    ├── 256x256.png
    └── 512x512.png
```

## Step 5: Build

```bash
npx electron-builder
```

## Step 6: Verify output

```
dist/
├── YourApp Setup 1.0.0.exe    # Windows installer
├── YourApp-1.0.0.dmg          # macOS disk image
├── YourApp-1.0.0.AppImage     # Linux portable
└── latest.yml                 # for auto-update
```

## Key Differences

| Feature | packager | builder |
|---------|----------|---------|
| Output | unpacked dir | installers |
| Auto-update | ❌ | ✅ latest.yml |
| Code signing | manual | built-in |
| Icons | manual | auto |
| NSIS/MSI | ❌ | ✅ |
| DMG | ❌ | ✅ |
| AppImage | ❌ | ✅ |
| deb/rpm | ❌ | ✅ |
