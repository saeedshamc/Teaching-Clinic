# جلسهٔ ۱۷۴ — App Bundle (AAB) و Play Console

## اهداف یادگیری
- تفاوت APK و AAB و چرا Play Store AAB می‌خواهد
- ساخت `bundleRelease`
- store listing: screenshots، description، graphics
- content rating، data safety، target audience
- upload به Play Console (manual و automated)

## پیش‌نیازها
- جلسهٔ ۱۷۳ (Signing و Keystore)
- Gradle build types

## مدت پیشنهادی: ۹۰ دقیقه

## مبحث ۱ — APK در برابر AAB

| | APK | AAB |
|---|---|---|
| چه می‌سازد | binary کامل برای یک دستگاه | bundle برای همهٔ دستگاه‌ها |
| حجم | بزرگ (همهٔ resourceها) | کوچک‌تر — Play فقط بخش لازم را deliver می‌کند |
| target | sideloading، APKMirror | **الزامی برای Play Store از ۲۰۲۱** |
| build | `assembleRelease` | `bundleRelease` |

Play با AAB خودش APKهای بهینه‌شده برای هر دستگاه می‌سازد (dynamic delivery).

## مبحث ۲ — ساخت AAB

```bash
./gradlew :app:bundleRelease
# خروجی: app/build/outputs/bundle/release/app-release.aab
```

پیش‌نیاز: release signingConfig درست (جلسهٔ ۱۷۳).

## مبحث ۳ — محتوای AAB

- `base/` — کد و resourceهای اصلی
- `abi/` splits برای معماری‌های مختلف (در صورت `splits`)
- language splits — فقط زبان‌های استفاده‌شده
- density splits — فقط drawableهای لازم

## مبحث ۴ — Store Listing در Play Console

هر اپ جدید نیاز دارد:
- **App name** + **short description** (۸۰ کاراکتر) + **full description** (۴۰۰۰ کاراکتر)
- **App icon** (512×512)
- **Feature graphic** (1024×500)
- **Screenshots** — حداقل ۲، phone + tablet + (اختیاری) 7"
- **Category** + **tags**
- **Content rating** — پرسش‌نامه IARC
- **Data safety** — چه داده‌هایی جمع می‌کنید و با چه کسی share می‌کنید
- **Target audience** — CHILDDirected? teen?
- **Privacy policy URL**

## مبحث ۵ — Release Tracks

```text
Internal testing → Closed testing → Open testing → Production
```

هر track:
- **Internal**: حداکثر ۱۰۰ tester — سریع‌ترین راه برای QA
- **Closed**: invite-only — beta کاربران خاص
- **Open**: هر کسی می‌تواند join کند — public beta
- **Production**: عمومی

هر track نسخهٔ خودش را دارد (versionCode جداگانه).

## مبحث ۶ — Upload به Play Console

**دستی:**
1. `Play Console → Release → Production → Create release`
2. Upload AAB
3. Release name + release notes
4. Review → rollout

**خودکار (fastlane یا Gradle Play Publisher):**
```bash
./gradlew publishReleaseBundle  # با Gradle Play Publisher plugin
```
یا `fastlane supply` برای metadata + `fastlane build` برای build.

## اشتباهات رایج
- upload کردن APK به‌جای AAB
- screenshot با وضعیت‌های ناقص یا دادهٔ فیک
- data safety نادرست → حذف اپ
- release notes خالی → کاربر نمی‌فهمد چه تغییری کرده

## جمع‌بندی

این جلسه فرایند انتشار روی Play Store را پوشش داد. `project/solution` یک پروژهٔ آمادهٔ `bundleRelease` است.

**جلسهٔ بعدی:** session-175 — Release Tracks و Versioning
