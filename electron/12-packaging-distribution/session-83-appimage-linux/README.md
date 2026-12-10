# جلسه ۸۳ — AppImage/deb/rpm لینوکس

## اهداف یادگیری
- AppImage: portable Linux executable
- deb/rpm: traditional package formats
- snap و flatpak (اختیاری)
- Linux-specific configuration
- Dependencies و library bundling

## پیش‌نیازها
- جلسه‌های ۷۸-۷۹: electron-builder

## مدت زمان پیشنهادی
۴۰ دقیقه

## فرمت‌های لینوکس

| Format | Use Case | Install |
|--------|----------|---------|
| AppImage | Portable, no install | chmod +x && ./app.AppImage |
| deb | Debian/Ubuntu | dpkg -i or apt |
| rpm | Fedora/RHEL | rpm -i or dnf |
| snap | Ubuntu canonical | snap install |
| flatpak | Cross-distro | flatpak install |

## پیکربندی لینوکس

```yaml
linux:
  target:
    - AppImage
    - deb
    - rpm
  category: Utility
  icon: build/icons
  maintainer: "Name <email@example.com>"
  vendor: Your Company
  synopsis: Short description
  description: |
    Long description of your app.
    Can span multiple lines.
  desktop:
    entry:
      Name: My App
      Comment: Short comment
      Categories: Utility;Development;
      Keywords: electron;app;
  artifactName: "${productName}-${version}-${arch}.${ext}"
```

## AppImage

- Single file، بدون install
- همهٔ dependencies bundled
- `electron-builder` از `appimage-builder` استفاده می‌کند
- نیاز به FUSE برای mount (یا `--appimage-extract-and-run`)

## deb

```yaml
linux:
  target: deb
  maintainer: "Name <email>"
  # Desktop entry auto-generated
  # dependencies auto-detected
```

## rpm

```yaml
linux:
  target: rpm
  # Similar to deb but for Fedora/RHEL/CentOS
```

## Dependencies

```yaml
# electron-builder auto-detects from package.json
# برای native modules:
npmRebuild: true
asarUnpack:
  - "**/*.node"
```

## Desktop Entry

```yaml
linux:
  desktop:
    entry:
      Name: My App
      Comment: Does something useful
      Categories: Utility;Office;
      StartupNotify: true
      StartupWMClass: my-app
```

## کد جلسه
`src/` — پروژه با:
- `electron-builder.yml` با linux config کامل
- `build/icons/` — PNG icons در size های مختلف
- `build/desktop-entry` — custom .desktop file (اختیاری)

## نکات
- AppImage برای تست و portable استفاده
- deb/rpm برای distribution رسمی
- `maintainer` برای deb/rpm metadata الزامی است
- icons باید در `build/icons/` با naming convention خاص باشند
- `electron-builder` روی لینوکس باید روی همان پلتفرم اجرا شود (یا CI)

## جمع‌بندی
- AppImage = portable، deb/rpm = traditional packages
- هر کدام use case خاص خود را دارند
- Dependencies باید bundled یا system-installed باشند
- جلسه بعد: Code Signing
