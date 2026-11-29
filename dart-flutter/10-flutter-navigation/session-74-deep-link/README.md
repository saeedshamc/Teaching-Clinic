# جلسه ۷۴ — Deep Link

## اهداف یادگیری
- Deep link چیست و چرا
- Universal Links (iOS) و App Links (Android)
- go_router با deep link
- URI scheme (myapp://)
- HTTPS deep link (https://example.com/path)
- Dynamic links و deferred deep link
- Platform configuration (AndroidManifest, Info.plist)
- Testing deep links

## پیش‌نیازها
- جلسه ۷۳ (go_router)

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### Deep Link types
- **Custom scheme**: `myapp://detail/123`
- **Universal/App Links**: `https://example.com/detail/123`
- **Deferred deep link**: کاربر بدون نصب اپ لینک را باز می‌کند → بعد از نصب به صفحهٔ درست می‌رود

### Android — intent-filter
```xml
<intent-filter>
  <action android:name="android.intent.action.VIEW"/>
  <category android:name="android.intent.category.DEFAULT"/>
  <category android:name="android.intent.category.BROWSABLE"/>
  <data android:scheme="myapp" android:host="detail"/>
</intent-filter>
```

### iOS — Associated Domains
```xml
<key>com.apple.developer.associated-domains</key>
<array><string>applinks:example.com</string></array>
```

### go_router + deep link
```dart
GoRouter(
  routes: [
    GoRoute(path: '/detail/:id', builder: ...),
  ],
  // go_router خودکار deep link را handle می‌کند
)
```

## کد مهم

`lib/main.dart` — اپ با go_router که deep link را پشتیبانی می‌کند + config snippets.

## خطاهای رایج
- AndroidManifest بدون `BROWSABLE` category
- iOS بدون Associated Domains entitlement
- HTTPS deep link نیازمند assetlinks.json (Android) و apple-app-site-association (iOS)

## جمع‌بندی
Deep link با go_router تقریباً خودکار کار می‌کند — فقط platform config لازم است.

**جلسهٔ بعد:** پروژهٔ Navigation.
