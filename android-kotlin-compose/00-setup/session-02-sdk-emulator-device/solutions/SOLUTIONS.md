# راه‌حل تمرین‌های جلسه ۲

## آسان

### ۱. نصب SDK کامل
در Settings → Android SDK → SDK Tools این موارد باید تیک داشته باشند: Android SDK Build-Tools, Android SDK Command-line Tools (latest), Android Emulator, Android SDK Platform-Tools. اگر تیک ندارند Apply را بزنید.

### ۲. ساخت AVD
Device Manager → Create Device → Pixel 7 → system image با Google APIs (آخرین API) → Finish → ▶. اولین بوت ۲-۵ دقیقه طول می‌کشد.

### ۳. adb devices
خروجی نمونه:
```
List of devices attached
emulator-5554   device
0A1B2C3D4E5F6G   device
```
اگر دستگاهی نیست، AVD را از Device Manager اجرا کنید یا گوشی را وصل کنید.

## متوسط

### ۴. Wireless Debugging
- Developer options → Wireless debugging → Pair device → کد و IP:port نمایش داده می‌شود.
- `adb pair IP:PAIR_PORT` → کد را وارد کنید → `adb connect IP:CONNECT_PORT` (port متفاوت است! port اصلی صفحه Wireless debugging).
- در Android Studio دستگاه بی‌سیم هم ظاهر می‌شود.

### ۵. sdkmanager
`sdkmanager --list | grep "platforms;android-30"` سپس `sdkmanager "platforms;android-30"`. اگر sdkmanager در PATH نیست: `<sdk>/cmdline-tools/latest/bin/sdkmanager`.

## سخت

### ۶. رفع خطای SDK location
- حذف `local.properties` → sync: "SDK location not found".
- راه‌حل ۱: `echo "sdk.dir=C:\\Users\\you\\AppData\\Local\\Android\\Sdk" > local.properties` (روی ویندوز بک‌اسلش‌ها را دو برابر کنید یا از `/` استفاده کنید).
- راه‌حل ۲: `ANDROID_HOME` را تنظیم کنید.

### ۷. چند AVD
دو AVD با android-34 و android-35 بسازید. یک اپ ساده را روی هر دو اجرا کنید؛ ممکن است تفاوت‌های permission یا رفتار Notification را ببینید.
