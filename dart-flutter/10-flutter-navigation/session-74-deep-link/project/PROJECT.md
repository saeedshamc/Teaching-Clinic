# پروژهٔ جلسه ۷۴ — Deep Link Navigation System

## صورت پروژه
یک سیستم deep link کامل بسازید:
- `DeepLinkHandler` — parse URL و navigate
- `AuthGuard` — redirect به login اگر necessary
- `UniversalLinks` — HTTPS deep link support
- `CustomScheme` — myapp:// scheme
- `FallbackPage` — وقتی link نامعتبر است
- `LinkPreview` — نمایش link قبل از open
- `PlatformConfig` — AndroidManifest و Info.plist snippets

نمونه:
```
https://example.com/product/123 → Product Detail
myapp://user/456?tab=settings → User Profile
```

## پاسخ
`solution/main.dart` — کپی در `lib/main.dart`
