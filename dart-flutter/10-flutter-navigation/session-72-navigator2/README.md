# جلسه ۷۲ — Navigator 2.0 (Imperative → Declarative)

## اهداف یادگیری
- مفهوم pages و Router
- Navigator.pages با Page widgets
- onDidRemovePage
- Custom Router و RouteInformationParser
- Deep linking دستی
- Back button handling
- Nested navigators با pages

## پیش‌نیازها
- جلسه ۷۱ (Navigator 1.0)

## مدت زمان پیشنهادی
۷۰ دقیقه

## درس

### Navigator 2.0 — pages-based
```dart
Navigator(
  pages: [
    MaterialPage(key: ValueKey('home'), child: HomePage()),
    MaterialPage(key: ValueKey('detail'), child: DetailPage()),
  ],
  onDidRemovePage: (page) {},
)
```

### Navigator 2.0؟
- URL و state sync (browser back/forward)
- Deep link پشتیبانی
- Stateful navigation (state در URL)
- Complex nested navigation

### RouteInformationParser
```dart
class MyRouter extends RouterDelegate<RouteSettings> {
  // parse URL → pages
  // pages → URL
}
```

## کد مهم

`lib/main.dart` — دموی Navigator 2.0 با pages و state.

## Legacy note
Navigator 1.0 هنوز کار می‌کند ولی Navigator 2.0 کنترل بیشتری روی URL و state می‌دهد. در عمل `go_router` (جلسه ۷۳) رایج‌ترین راه استفاده از Navigator 2.0 است.

## خطاهای رایج
- `pages` باید `Page` widgets باشند نه `Widget` ساده
- `onDidRemovePage` باید state را sync کند
- Back button بدون `PopScope` یا Router handling درست کار نمی‌کند

## جمع‌بندی
Navigator 2.0 declarative است — pages از state ساخته می‌شوند.

**جلسهٔ بعد:** go_router.
