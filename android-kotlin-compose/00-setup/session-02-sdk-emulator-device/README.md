# جلسه ۲ — SDK، Emulator و دیباگ روی دستگاه

## اهداف یادگیری

- اجزای Android SDK را بشناسید و مدیریت کنید.
- یک AVD (Android Virtual Device) بسازید و اجرا کنید.
- روی دستگاه واقعی با USB و Wireless Debugging دیباگ کنید.
- خطاهای رایج Gradle sync و SDK را تشخیص و رفع کنید.

## پیش‌نیازها

- جلسهٔ ۱ (نصب Android Studio) کامل شده باشد.

## زمان پیشنهادی

۶۰ تا ۹۰ دقیقه.

---

## بخش ۱ — اجزای Android SDK

Android SDK از این بخش‌ها تشکیل شده:

| بخش | توضیح |
|---|---|
| **SDK Platforms** | نسخه‌های Android (android-34, 35, ...) — هرکدام یک API level |
| **Build-Tools** | ابزارهای کامپایل (aapt2, d8, ...) — برای هر platform یک نسخه |
| **Platform-Tools** | `adb` و `fastboot` — برای دیباگ و نصب روی دستگاه |
| **Emulator** | شبیه‌ساز اندروید |
| **System Images** | ایمیج سیستم‌عامل برای emulator |
| **Command-line Tools** | `sdkmanager` و `avdmanager` برای استفادهٔ ترمینالی |
| **Sources** | سورس Android (برای خواندن پیاده‌سازی APIها) |

### SDK Manager در Android Studio

مسیر: **Settings → Languages & Frameworks → Android SDK**

- تب **SDK Platforms**: پلتفرم‌هایی که targetSdk/minSdk شما به آن‌ها نیاز دارد.
- تب **SDK Tools**: ابزارهای لازم — حتماً این‌ها را فعال کنید:
  - Android SDK Build-Tools
  - Android SDK Command-line Tools
  - Android Emulator
  - Android SDK Platform-Tools

> قانون: برای هر `compileSdk` یک Platform نصب کنید؛ Build-Tools معمولاً آخرین نسخه کافی است.

### sdkmanager از ترمینال

```bash
sdkmanager --list                    # لیست همهٔ پکیج‌ها
sdkmanager "platforms;android-35"    # نصب یک پلتفرم
sdkmanager "platform-tools"          # نصب adb
sdkmanager --licenses                # پذیرش لایسنس‌ها
```

---

## بخش ۲ — ساخت AVD (Android Virtual Device)

1. در Android Studio: **Tools → Device Manager** (یا آیکون Device Manager در toolbar).
2. روی **Create Device** کلیک کنید.
3. یک Device definition انتخاب کنید — برای کار روزمره `Pixel 7` یا `Pixel 8` مناسب است.
4. یک System Image انتخاب کنید — ترجیحاً **Google APIs** یا **Google Play** با آخرین API level.
   - برای بیشتر کارها Google APIs کافی است؛ Google Play برای تست in-app purchase لازم است.
5. نام AVD را بدهید و **Finish**.
6. دکمهٔ ▶ (Play) کنار AVD را بزنید تا emulator بوت شود (چند دقیقه طول می‌کشد).

### نکات emulator

- **Cold Boot**: اگر AVD کند است، از Device Manager منوی AVD → Cold Boot Now.
- **Wipe Data**: برای پاک کردن داده‌ها (مثلاً لاگین‌ها) → Wipe Data.
- **Snapshots**: Quick Boot از snapshot استفاده می‌کند و سریع بالا می‌آید.

---

## بخش ۳ — دیباگ روی دستگاه واقعی

### آماده‌سازی دستگاه (Android 11+)

1. **Settings → About phone → Build number** را ۷ بار بزنید تا Developer Options فعال شود.
2. **Settings → System → Developer options** را باز کنید.
3. **USB debugging** را فعال کنید.
4. گوشی را با کابل USB به سیستم وصل کنید.

### تأیید اتصال

```bash
adb devices
```

خروجی باید دستگاه را با وضعیت `device` نشان دهد. اگر `unauthorized` دیدید، روی گوشی دیالوگ **Allow USB debugging** را تأیید کنید.

### Wireless Debugging (Android 11+)

1. در Developer options گزینهٔ **Wireless debugging** را فعال کنید.
2. **Pair device with pairing code** را بزنید — یک کد و IP:port نمایش داده می‌شود.
3. در ترمینال:

```bash
adb pair <ip>:<pair-port>
# کد pairing را وارد کنید
adb connect <ip>:<connect-port>   # port دیگری که در صفحهٔ Wireless debugging است
```

### استفاده در Android Studio

- دستگاه/امولاتور در Device Manager ظاهر می‌شود — انتخابش کنید و Run بزنید.

---

## بخش ۴ — خطاهای رایج و رفع آن‌ها

| خطا | علت | راه‌حل |
|---|---|---|
| `SDK location not found` | `local.properties` یا `ANDROID_HOME` نیست | `sdk.dir=C:\\...\\Android\\Sdk` در `local.properties` یا ANDROID_HOME تنظیم کنید |
| `Failed to find Platform SDK` | پلتفرم compileSdk نصب نیست | در SDK Manager همان API level را نصب کنید |
| `adb: device unauthorized` | دیالوگ Allow روی گوشی تأیید نشده | روی گوشی تأیید کنید یا `adb kill-server && adb start-server` |
| `emulator: ERROR: x86_64 emulation currently requires hardware acceleration` | Intel HAXM/Hyper-V خاموش | در BIOS virtualization را فعال کنید یا از ARM image استفاده کنید |
| Gradle sync timeout | شبکه/فیلترشکن | در `gradle.properties` مقدار `org.gradle.jvmargs` را افزایش دهید و retry کنید |
| `No connected devices` | ADB server مشکل دارد | `adb kill-server` سپس `adb start-server` |

---

## جمع‌بندی

در این جلسه اجزای SDK را شناختید، AVD ساختید و اجرا کردید، روی دستگاه واقعی با USB و Wireless دیباگ کردید و رایج‌ترین خطاهای راه‌اندازی را رفع کردید.

**جلسهٔ بعد:** `00-setup/session-03-first-project-and-git/` — اولین پروژه و Git
