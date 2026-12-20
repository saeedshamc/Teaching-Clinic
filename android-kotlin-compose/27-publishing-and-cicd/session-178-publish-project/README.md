# جلسهٔ ۱۷۸ — پروژهٔ انتشار (Release Pipeline)

## اهداف یادگیری
- ترکیب همهٔ مفاهیم انتشار: signing، AAB، versioning، CI/CD، distribution
- طراحی یک release pipeline production-ready
- مستندسازی فرایند release برای تیم

## پیش‌نیازها
- جلسات ۱۷۳ تا ۱۷۷

## مدت پیشنهادی: ۱۲۰ دقیقه

## پروژه: Pipeline کامل برای اپ کلینیک

`project/solution` شامل:

```text
app/build.gradle.kts       ← version.properties + signingConfigs + release
version.properties         ← versionCode=1, versionName=1.0.0
app/proguard-rules.pro     ← keep rules
.github/workflows/release.yml ← tag-triggered release build
storeListing/README.md     ← چک‌لیست assetها
RELEASING.md               ← مستندات فرایند
```

## Release Flow

```text
۱. feature branch → PR → CI (build+test+lint)
۲. merge به main → staging/closed testing
۳. tag v1.0.0 → GitHub Actions → bundleRelease → artifact
۴. upload AAB به Play Internal
۵. QA → promote به Closed → staged rollout Production
۶. monitor Crashlytics → 100%
```

## چک‌لیست قبل از هر Release

- [ ] `version.properties` به‌روز (versionCode+1)
- [ ] `RELEASING.md` به‌روز
- [ ] release notes نوشته شده
- [ ] keystore backup secure
- [ ] CI green روی main
- [ ] Crashlytics clean از crashهای unresolved

## معیار موفقیت

- `assembleDebug` و `lint` موفق
- `bundleRelease` با keystore واقعی کار می‌کند (debug fallback برای تست)
- هیچ secret در git نیست
- `.github/workflows/release.yml` با secrets کار می‌کند
