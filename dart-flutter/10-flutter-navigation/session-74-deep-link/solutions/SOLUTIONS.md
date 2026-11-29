# پاسخ تمرین‌های جلسه ۷۴

## آسان
```dart
GoRoute(
  path: '/detail/:id',
  builder: (context, state) => DetailPage(id: state.pathParameters['id']!),
)
// myapp://detail/123 → DetailPage(id: '123')
```

## متوسط
```xml
<!-- AndroidManifest.xml -->
<intent-filter>
  <action android:name="android.intent.action.VIEW"/>
  <category android:name="android.intent.category.DEFAULT"/>
  <category android:name="android.intent.category.BROWSABLE"/>
  <data android:scheme="myapp" android:host="detail"/>
</intent-filter>
```

```xml
<!-- ios/Runner/Info.plist or entitlements -->
<key>com.apple.developer.associated-domains</key>
<array><string>applinks:example.com</string></array>
```

## سخت
```dart
// Deferred deep link — Firebase Dynamic Links
final link = await FirebaseDynamicLinks.instance.getInitialLink();
if (link != null) {
  final path = link.link?.path;
  context.go(path ?? '/');
}

// Fallback to web
GoRouter(
  errorBuilder: (context, state) => WebView(url: 'https://example.com${state.uri}'),
)
```
