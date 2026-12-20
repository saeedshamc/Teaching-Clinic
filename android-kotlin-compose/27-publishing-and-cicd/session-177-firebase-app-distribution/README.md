# جلسهٔ ۱۷۷ — Firebase App Distribution

## اهداف یادگیری
- Firebase App Distribution برای beta testing قبل از Play Store
- ساخت APK/AAB برای testerها
- Gradle task `appDistributionUpload*`
- گروه‌های tester و release notes خودکار
- CI integration برای auto-distribute

## پیش‌نیازها
- Firebase setup (جلسهٔ ۱۳۲)
- GitHub Actions (جلسهٔ ۱۷۶)
- Signing (جلسهٔ ۱۷۳)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — App Distribution چیست؟

یک سرویس Firebase برای توزیع buildهای پیش از انتشار:

```text
Developer → build APK/AAB → Firebase App Distribution → testers
                                                              ↓
                                                    install via Firebase App Tester
```

مزایا نسبت به Play Internal:
- بدون review — فوراً در دست testerها
- groups بر اساس team/role
- release notes + crash feedback یکجا
- مناسب برای QA داخلی و dogfooding

## مبحث ۲ — Setup

۱. Firebase Console → App Distribution → Get started
۲. App را register کنید (package name)
۳. testers را با email اضافه کنید یا groups بسازید
۴. `firebase-appdistribution` dependency اضافه کنید:

```kotlin
// app/build.gradle.kts
dependencies {
    implementation(platform(libs.firebase.bom))
    implementation(libs.firebase.appdistribution)
}
```

۵. `google-services.json` لازم است (مثل بقیهٔ Firebase).

## مبحث ۳ — ساخت APK برای distribution

```bash
./gradlew :app:assembleRelease
# یا برای tester:
./gradlew :app:assembleDebug   # debug APK برای internal testing
```

## مبحث ۴ — Upload با Gradle

ابتدا plugin را در root اضافه کنید:

```kotlin
// settings.gradle.kts یا build.gradle.kts root
id("com.google.firebase.appdistribution") version "5.1.0"
```

سپس در app:

```kotlin
// app/build.gradle.kts
apply(plugin = "com.google.firebase.appdistribution")

// service account credentials برای CI:
// فایل serviceAccountKey.json در local.properties یا env
```

Upload:

```bash
./gradlew :app:appDistributionUploadDebug \
  --app="1:123456789:android:abc123" \
  --groups="qa-team" \
  --releaseNotes="Fix login crash"
```

پارامترها:
- `--app` — Firebase App ID
- `--groups` — گروه‌های tester (با کاما)
- `--releaseNotes` — یادداشت برای testerها
- `--artifactType="APK"` یا `"AAB"`

## مبحث ۵ — CI Integration

```yaml
# .github/workflows/distribute.yml
- name: Upload to Firebase App Distribution
  uses: wzieba/Firebase-Distribution-Github-Action@v1
  with:
    appId: ${{ secrets.FIREBASE_APP_ID }}
    serviceCredentialsFileContent: ${{ secrets.FIREBASE_SERVICE_ACCOUNT }}
    groups: qa-team
    file: app/build/outputs/apk/release/app-release.apk
    releaseNotes: "Build ${{ github.run_number }}"
```

## مبحث ۶ — App Distribution vs Play Internal

| | App Distribution | Play Internal |
|---|---|---|
| review | ندارد | دارد (سریع) |
| install | Firebase App Tester | Play Store |
| crash reports | Crashlytics جدا | Play Console |
| مناسب برای | QA داخلی، dogfooding | testerهای عمومی‌تر |

## اشتباهات رایج
- upload بدون `google-services.json`
- debug APK برای release testing → با release key sign کنید
- tester groups اشتباه → build به افراد اشتباه می‌رسد
- فراموش کردن release notes → tester نمی‌داند چه چیزی test کند

## جمع‌بندی

`project/solution` یک پروژهٔ Firebase با `firebase-appdistribution` dependency است — `compileDebugKotlin` موفق. Upload واقعی نیازمند Firebase project و service account دارد.

**جلسهٔ بعدی:** session-178 — پروژهٔ انتشار (پایان ماژول ۲۷)
