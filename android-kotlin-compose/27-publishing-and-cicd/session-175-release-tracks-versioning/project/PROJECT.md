# پروژه: استراتژی Release

یک `RELEASING.md` بنویسید که:
- versioning scheme را مشخص کند
- مراحل هر release (dev → internal → closed → production) را لیست کند
- rollback plan داشته باشد
- CI triggers را مشخص کند

و `version.properties` + `version-bump` task را در پروژه پیاده کنید.

## معیار موفقیت
- `versionCode`/`versionName` از یک منبع واحد
- `./gradlew bumpVersion` ورژن را زیاد کند
- RELEASING.md کامل و قابل اجرا
