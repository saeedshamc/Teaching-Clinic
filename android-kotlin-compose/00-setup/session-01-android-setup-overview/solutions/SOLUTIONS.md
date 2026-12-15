# راه‌حل تمرین‌های جلسه ۱

## آسان

### ۱. چک‌لیست نصب
مراحل دقیقاً همان‌هایی است که در README توضیح داده شد: دانلود → اجرا → Standard Install → Accept Licenses → Finish. برای هر مرحله می‌توانید screenshot بگیرید.

### ۲. نسخه‌ها
از Help → About Android Studio. نمونه خروجی:
```
Android Studio Otter 2 | 2025.2.1
Build #AI-252.23892.409.2521.13114758
Runtime version: 21.0.8+-13880784-b1038.72  (JBR)
VM: OpenJDK 64-Bit Server VM by JetBrains s.r.o.
```

### ۳. اسکریپت verify
اجرا: `bash src/verify-setup.sh`
- اگر `adb` یا `emulator` پیدا نشد، یعنی platform-tools/emulator در PATH نیست — جلسهٔ ۲ راه‌حل را توضیح می‌دهد.
- اگر `kotlinc` پیدا نشد اشکالی ندارد؛ Kotlin از طریق Android Studio/JBR کار می‌کند.

## متوسط

### ۴. مقایسه JDK
`java -version` روی PATH ممکن است JDK سیستم (مثلاً ۱۷) را نشان دهد، در حالی که Android Studio از JBR ۲۱ استفاده می‌کند. اگر پروژه نیاز به Java ۱۷+ دارد هر دو OK هستند، اما اگر JAVA_HOME به Java ۸ اشاره کند Gradle خطا می‌دهد. راه‌حل: `JAVA_HOME` را به JBR داخلی اشاره دهید یا unset کنید.

### ۵. SDK Path
معمولاً `C:\Users\<user>\AppData\Local\Android\Sdk\platforms` حاوی پوشه‌هایی مثل `android-34`, `android-35`, `android-36` است. هر پوشه یک API level است.

## سخت

### ۶. Troubleshooting
- `JAVA_HOME` را به یک مسیر اشتباه (مثلاً Java 8) تنظیم کنید → `gradle sync` خطای "Unsupported class file major version" می‌دهد → با اصلاح JAVA_HOME رفع می‌شود.
- یا `ANDROID_HOME` را خالی کنید → sync خطای "SDK location not found" → با تنظیم آن یا ساخت `local.properties` با `sdk.dir=...` رفع می‌شود.

### ۷. مستندات
- **Windows**: .exe installer، روی Program Files نصب می‌شود، JBR در `C:\Program Files\Android\Android Studio\jbr`.
- **macOS**: .dmg، .app به Applications، JBR در `Contents/jbr/Contents/Home`.
- **Linux**: .tar.gz، اکسترکت در home یا /opt، JBR در `jbr/`.
