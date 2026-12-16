# تمرین‌های جلسهٔ ۱۷۱

## آسان
۱. یک `ClinicTextField` composable مشترک بسازید که label + error message پشتیبانی کند.
۲. `SharedGreeting` را طوری تغییر دهید که روی Desktop با `Window` بزرگ‌تر نمایش داده شود.

## متوسط
۳. یک `expect fun hapticFeedback()` اضافه کنید که در Android `HapticFeedbackConstants` و در Desktop یک no-op باشد.
۴. یک navigation ساده بین دو صفحهٔ shared بسازید (state-based، بدون Navigation CMP فعلاً).

## سخت
۵. یک `expect class Clipboard` بسازید که در Android از `ClipboardManager` و در JVM از `java.awt.Toolkit` استفاده کند.
۶. `ClinicCard` را طوری parameterize کنید که `onClick` اختیاری داشته باشد و در صورت null non-clickable باشد.
