# تمرین‌های جلسهٔ ۱۷۵

## آسان
۱. `versionCode` را به git commit count تبدیل کنید.
۲. `versionName` را به semantic versioning تغییر دهید و یک CHANGELOG.md بنویسید.

## متوسط
۳. یک `release` Gradle task بسازید که `versionCode` را از `version.properties` بخواند و بعد از build آن را +۱ کند.
۴. یک جدول برای release tracks بنویسید که کدام track برای کدام stage استفاده می‌شود.

## سخت
۵. یک `version-bump.gradle.kts` convention plugin بسازید که با `./gradlew bumpVersion` ورژن را زیاد کند.
۶. یک CI workflow بنویسید که فقط وقتی `version.properties` تغییر کند release بسازد.
