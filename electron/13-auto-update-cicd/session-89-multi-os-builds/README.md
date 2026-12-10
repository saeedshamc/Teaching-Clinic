# جلسه ۸۹ — بیلد چندسیستم‌عاملی

## اهداف یادگیری
- Build روی هر OS فقط برای همان OS
- Cross-compilation و limitations
- Wine برای Windows builds روی Linux
- macOS builds فقط روی macOS
- CI/CD برای multi-OS
- Un Universal binaries

## پیش‌نیازها
- جلسه ۸۸: GitHub Actions CI
- جلسه‌های ۸۱-۸۳: platform-specific packaging

## مدت زمان پیشنهادی
۴۰ دقیقه

## محدودیت اصلی

electron-builder **نمی‌تواند** cross-compile کند:
- Windows EXE فقط روی Windows (یا Wine)
- macOS DMG فقط روی macOS
- Linux AppImage فقط روی Linux

## راه‌حل‌ها

### ۱. Multi-OS CI (توصیه‌شده)

```yaml
# GitHub Actions matrix
strategy:
  matrix:
    os: [windows-latest, macos-latest, ubuntu-latest]
```

### ۲. Wine برای Windows روی Linux

```bash
# نصب Wine
sudo apt install wine64

# Build Windows روی Linux
npx electron-builder --win --x64
```

محدودیت‌ها:
- NSIS installer ممکن است کار نکند
- Code signing مشکل دارد
- Native modules باید rebuild شوند

### ۳. macOS روی Linux (غیرممکن)

macOS DMG فقط روی macOS ساخته می‌شود. باید از:
- GitHub Actions macos-latest
- MacStadium / MacinCloud
- خودتان روی مک

### ۴. Universal Binary (macOS)

```bash
# روی macOS با هر دو arch
npx electron-builder --mac --universal

# یا جداگانه:
npx electron-builder --mac --x64 --arm64
```

## Architecture Support

```yaml
win:
  target:
    - target: nsis
      arch: [x64, arm64]  # Intel + ARM Windows

mac:
  target:
    - target: dmg
      arch: [x64, arm64]  # Intel + Apple Silicon

linux:
  target:
    - target: AppImage
      arch: [x64, arm64]
```

## کد جلسه
`src/` — پروژه با:
- `electron-builder.yml` با arch برای هر پلتفرم
- `.github/workflows/build-all.yml` — matrix برای همه
- `scripts/build-all.sh` — local build script

## نکات
- `arch` در target مشخص می‌شود
- `universal` برای macOS هر دو Intel و ARM
- arm64 Windows و Linux در حال رشد است
- Wine برای testing است نه production

## جمع‌بندی
- هر OS روی خودش build می‌شود
- CI matrix بهترین راه‌حل
- Universal binary برای macOS
- جلسه بعد: Capstone Auto-update
