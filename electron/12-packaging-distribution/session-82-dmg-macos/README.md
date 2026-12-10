# جلسه ۸۲ — DMG مک

## اهداف یادگیری
- ساخت DMG برای macOS
- ZIP distribution
- macOS-specific configuration
- Icons و entitlements
- Hardened Runtime و Gatekeeper

## پیش‌نیازها
- جلسه‌های ۷۸-۷۹: electron-builder

## مدت زمان پیشنهادی
۴۰ دقیقه

## DMG چیست؟

Disk Image — فرمت استاندارد توزیع اپلیکیشن مک. کاربر DMG را باز می‌کند، اپ را به Applications می‌کشد.

## پیکربندی macOS

```yaml
mac:
  target:
    - dmg
    - zip
  category: public.app-category.productivity
  icon: build/icon.icns
  hardenedRuntime: true
  gatekeeperAssess: false
  entitlements: build/entitlements.mac.plist
  entitlementsInherit: build/entitlements.mac.plist
  extendInfo:
    NSCameraUsageDescription: "Camera access needed"
    NSMicrophoneUsageDescription: "Microphone access needed"
  artifactName: "${productName}-${version}-${arch}.${ext}"
```

## Icons

```bash
# ساخت icon.icns از PNG
mkdir icon.iconset
sips -z 16 16 icon.png --out icon.iconset/icon_16x16.png
sips -z 32 32 icon.png --out icon.iconset/icon_16x16@2x.png
# ... همه size ها
iconutil -c icns icon.iconset -o icon.icns
```

## Entitlements

```xml
<!-- build/entitlements.mac.plist -->
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>com.apple.security.cs.allow-jit</key>
    <true/>
    <key>com.apple.security.cs.allow-unsigned-executable-memory</key>
    <true/>
    <key>com.apple.security.cs.disable-library-validation</key>
    <true/>
    <key>com.apple.security.device.audio-input</key>
    <true/>
    <key>com.apple.security.device.camera</key>
    <true/>
</dict>
</plist>
```

## Hardened Runtime

- `hardenedRuntime: true` — الزامی برای notarization
- محدودیت‌های امنیتی: JIT، unsigned memory، library validation
- entitlements برای دسترسی‌های خاص (camera, mic, etc.)

## DMG vs ZIP

| | DMG | ZIP |
|---|---|---|
| Install | Drag to Applications | Unzip manually |
| Size | Slightly larger | Smaller |
| Best for | End users | Developers/CI |

## کد جلسه
`src/` — پروژه با:
- `electron-builder.yml` با mac config کامل
- `build/entitlements.mac.plist`
- `build/icon.icns` (placeholder)
- `scripts/make-icon.sh` — ساخت icon از PNG

## نکات
- DMG فقط روی macOS ساخته می‌شود (یا CI با macOS runner)
- `hardenedRuntime` + entitlements برای notarization لازم است
- `gatekeeperAssess: false` برای skip Gatekeeper check در build
- Universal binary: `--universal` flag

## جمع‌بندی
- DMG = standard macOS distribution
- Entitlements برای دسترسی‌های سیستم
- Hardened Runtime برای security + notarization
- جلسه بعد: AppImage/deb/rpm لینوکس
