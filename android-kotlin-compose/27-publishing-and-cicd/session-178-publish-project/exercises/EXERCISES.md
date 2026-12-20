# تمرین‌های جلسهٔ ۱۷۸

## آسان
۱. `RELEASING.md` را با جزئیات بیشتر برای تیم بنویسید (چه کسی چه کاری می‌کند).
۲. یک `CHANGELOG.md` با فرمت Keep a Changelog بسازید.

## متوسط
۳. `version.properties` را به `version.gradle.kts` convention plugin منتقل کنید.
۴. یک `publishRelease` task بسازید که AAB را با Gradle Play Publisher plugin upload کند.

## سخت
۵. یک `release-candidate` branch strategy بنویسید که RC buildها به Internal track بروند.
۶. یک `hotfix` workflow بنویسید که از هر tag قدیمی branch بسازد، fix را cherry-pick کند و release کند.
