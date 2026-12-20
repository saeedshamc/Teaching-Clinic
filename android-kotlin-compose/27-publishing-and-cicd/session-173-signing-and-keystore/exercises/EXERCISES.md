# تمرین‌های جلسهٔ ۱۷۳

## آسان
۱. یک keystore آزمایشی با `keytool` بسازید و fingerprint آن را با `keytool -list` ببینید.
۲. `versionCode` را به ۲ و `versionName` به "1.1" تغییر دهید.

## متوسط
۳. `signingConfigs` را طوری تنظیم کنید که اگر `local.properties` کلید نداشت، build با debug key ادامه دهد (fallback).
۴. `proguard-rules.pro` را طوری بنویسید که modelهای kotlinx.serialization keep شوند.

## سخت
۵. یک task `verifyReleaseSigning` بسازید که قبل از `bundleRelease` چک کند keystore وجود دارد و پسوردها خالی نیستند.
۶. CI-ready کنید: خواندن keystore از env variable به‌جای file (`System.getenv("KEYSTORE_BASE64")`).
