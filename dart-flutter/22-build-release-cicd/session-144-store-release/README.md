# جلسه ۱۴۴ — انتشار روی فروشگاه‌ها

## اهداف یادگیری
- Google Play Console و App Store Connect
- Build formats: APK, AAB, IPA
- App metadata و screenshots
- Versioning و build numbers
- Release tracks (internal, closed, open, production)

## پیش‌نیازها
- جلسه ۱۴۳ (امضای اپ)

## مدت زمان پیشنهادی
۶۰ دقیقه

## محتوای درس

### ۱. Build Formats
| Format | Platform | |
|---|---|---|
| APK | Android | نصب مستقیم، testing |
| AAB | Android | Google Play (الزامی) |
| IPA | iOS | App Store / TestFlight |

```bash
flutter build apk --release        # APK
flutter build appbundle --release  # AAB
flutter build ipa --release        # IPA (نیازمند Xcode)
```

### ۲. Versioning
```yaml
# pubspec.yaml
version: 1.2.3+45
# versionName=1.2.3, versionCode=45
```
- `versionCode` باید برای هر release جدید افزایش یابد
- `versionName` برای کاربران نمایش داده می‌شود

### ۳. Google Play Tracks
- **Internal testing**: تیم کوچک، سریع
- **Closed testing**: beta testers
- **Open testing**: هر کسی می‌تواند join کند
- **Production**: عمومی

### ۴. App Metadata
- Title, short description, full description
- Screenshots (حداقل ۲، حداکثر ۸)
- Feature graphic (1024x500)
- Privacy policy URL
- Content rating questionnaire

### ۵. App Store Connect
- Create app record
- Upload build via Xcode یا Transporter
- Fill metadata, screenshots
- Submit for review

### ۶. Pre-release Checklist
- [ ] Version code incremented
- [ ] All flavors tested
- [ ] Crashlytics/analytics configured
- [ ] Privacy policy URL
- [ ] Screenshots for all device sizes
- [ ] Content rating completed

## کد نمونه
`lib/main.dart` یک اپ ساده است که نشان می‌دهد release process به کد مربوط نیست.

## خطاهای رایج
- versionCode تکراری → Play Console reject
- screenshots با سایز اشتباه
- privacy policy نداشتن → reject
- targetSdkVersion قدیمی

## جمع‌بندی
انتشار روی فروشگاه نیازمند آمادگی metadata و testing است. جلسه بعد: CI/CD.
