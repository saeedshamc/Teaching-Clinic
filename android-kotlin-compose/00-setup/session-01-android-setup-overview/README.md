# جلسه ۱ — نصب Android Studio و JDK

## اهداف یادگیری

- مفهوم JDK و نقش آن در توسعهٔ اندروید را بفهمید.
- Android Studio را روی Windows، Linux و macOS نصب کنید.
- تفاوت JDK داخلی Android Studio با JDK سیستم را درک کنید.
- اولین اجرای Android Studio و تنظیمات اولیه را انجام دهید.

## پیش‌نیازها

- آشنایی مقدماتی با کامپیوتر و ال.
- اتصال اینترنت برای دانلود Android Studio و SDK.

## زمان پیشنهادی

۶۰ تا ۹۰ دقیقه (بسته به سرعت اینترنت).

---

## بخش ۱ — JDK چیست و چرا لازم است؟

برای توسعهٔ اپلیکیشن اندروید به **Java Development Kit (JDK)** نیاز دارید، چون:

1. کد Kotlin به بایت‌کد JVM کامپایل می‌شود.
2. ابزارهای Gradle و Android SDK روی JVM اجرا می‌شوند.
3. Android Studio خودش روی JVM کار می‌کند.

### JDK داخلی Android Studio (JBR)

Android Studio یک JDK داخلی به نام **JetBrains Runtime (JBR)** دارد که مخصوص خودش است. شما **نیازی به نصب JDK جداگانه ندارید** — Android Studio و Gradle از همان JBR استفاده می‌کنند. این JBR معمولاً در مسیر زیر قرار دارد:

- Windows: `C:\Program Files\Android\Android Studio\jbr`
- macOS: `/Applications/Android Studio.app/Contents/jbr/Contents/Home`
- Linux: `/opt/android-studio/jbr`

> نکته: اگر متغیر `JAVA_HOME` به یک JDK قدیمی (مثل Java 8) اشاره کند، ممکن است Gradle sync خطا بدهد. بهتر است `JAVA_HOME` را به JBR داخلی Android Studio اشاره دهید یا اصلاً تنظیم نکنید و بگذارید Android Studio خودش مدیریت کند.

---

## بخش ۲ — نصب Android Studio

### Windows

1. به https://developer.android.com/studio بروید و نسخهٔ Stable را دانلود کنید.
2. فایل `android-studio-*.exe` را اجرا کنید.
3. در ویزارد نصب، گزینهٔ **Android SDK** و **Android Virtual Device** را فعال نگه دارید.
4. مسیر پیش‌فرض `C:\Program Files\Android\Android Studio` مناسب است.
5. پس از نصب، Android Studio را اجرا کنید.

### macOS

1. فایل DMG را دانلود و باز کنید.
2. `Android Studio.app` را به پوشهٔ Applications بکشید.
3. اجرا: روی آیکون راست‌کلیک → Open (برای عبور از Gatekeeper).

### Linux

1. فایل `.tar.gz` را دانلود کنید.
2. آن را در `/opt` یا `$HOME` اکسترکت کنید:

```bash
tar -xzf android-studio-*.tar.gz -C ~/Applications/
```

3. برای دسترسی راحت، یک symlink یا entry در منوی برنامه‌ها بسازید.
4. برای اجرای ترمینال: `~/Applications/android-studio/bin/studio.sh`

---

## بخش ۳ — راه‌اندازی اولیه (First Run)

هنگام اولین اجرا، Android Studio ویزارد Setup را نشان می‌دهد:

1. **Install Type**: گزینهٔ **Standard** را انتخاب کنید (ساده‌ترین مسیر).
2. **Theme**: هر تمی دوست دارید (Darcula برای حالت تیره).
3. **Verify Settings**: Android Studio لیست اجزایی که نصب می‌کند را نشان می‌دهد:
   - Android SDK
   - Android SDK Platform (آخرین نسخه)
   - Android Virtual Device
4. **Accept Licenses**: همهٔ لایسنس‌ها را بپذیرید.
5. صبر کنید تا دانلود و نصب کامل شود (چند گیگابایت).

---

## بخش ۴ — بررسی نصب (Verification Checklist)

این چک‌لیست را در `exercises/EXERCISES.md` هم دارید. به‌صورت خلاصه:

- [ ] Android Studio باز می‌شود و صفحهٔ Welcome را نشان می‌دهد.
- [ ] در **Settings → Languages & Frameworks → Android SDK** مسیر SDK دیده می‌شود.
- [ ] در تب **SDK Platforms** حداقل یک پلتفرم Android نصب است.
- [ ] در تب **SDK Tools** گزینه‌های `Android SDK Build-Tools` و `Android Emulator` فعال‌اند.
- [ ] دستور `java -version` (در صورت تنظیم JAVA_HOME) نسخهٔ ۱۷ یا بالاتر نشان می‌دهد.

---

## بخش ۵ — بررسی نسخه‌ها

در Android Studio از مسیر **Help → About** (یا **Android Studio → About** در macOS) نسخه‌ها را ببینید:

- Android Studio version
- Build #
- Runtime version (JBR)

نسخه‌های مهم را یادداشت کنید — در جلسهٔ بعد دربارهٔ SDK Manager صحبت می‌کنیم.

---

## اشتباهات رایج

| مشکل | راه‌حل |
|---|---|
| `JAVA_HOME is not set` | یا JAVA_HOME را به JBR داخلی اشاره دهید یا آن را unset کنید |
| Gradle sync با Java 8 خطا می‌دهد | JDK قدیمی را از PATH حذف کنید یا JAVA_HOME را اصلاح کنید |
| دانلود SDK/قطع می‌شود | از VPN یا mirror مناسب استفاده کنید؛ در SDK Manager retries |
| Android Studio باز نمی‌شود (Linux) | معمولاً مشکل OpenGL است: `sudo apt install libnss3 libasound2` |

---

## بهترین‌رویه‌ها

- همیشه آخرین نسخهٔ **Stable** را نصب کنید، نه Canary/ Beta (مگر برای تست ویژگی‌های جدید).
- مسیر نصب را در مسیرهای پیش‌فرض نگه دارید تا ابزارها درست کار کنند.
- پس از نصب، **SDK Update** را در Android Studio چک کنید (Help → Check for Updates).

---

## جمع‌بندی

در این جلسه JDK و نقش آن را فهمیدید، Android Studio را روی سیستم‌عامل خود نصب کردید و ویزارد راه‌اندازی اولیه را کامل کردید. در جلسهٔ بعد SDK Manager، ساخت AVD و دیباگ روی دستگاه واقعی را بررسی می‌کنیم.

**جلسهٔ بعد:** `00-setup/session-02-sdk-emulator-device/` — SDK، Emulator و دیباگ روی دستگاه
