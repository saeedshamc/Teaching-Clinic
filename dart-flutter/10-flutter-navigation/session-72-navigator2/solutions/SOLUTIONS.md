# پاسخ تمرین‌های جلسه ۷۲

## آسان
```dart
Navigator(
  pages: [
    MaterialPage(key: ValueKey('home'), child: HomePage()),
    MaterialPage(key: ValueKey('detail'), child: DetailPage()),
  ],
  onDidRemovePage: (page) {},
)
```

## متوسط
```dart
class MyRouter extends RouterDelegate<RouteSettings> {
  List<Page> _pages = [];
  @override
  Widget build(BuildContext context) => Navigator(pages: _pages, onDidRemovePage: ...);
  @override
  Future<void> setNewRoutePath(RouteSettings configuration) async {
    // parse URL → update _pages
  }
}
```

## سخت
```dart
// RouteInformationParser
class MyRouteParser extends RouteInformationParser<RouteSettings> {
  @override
  Future<RouteSettings> parseRouteInformation(RouteInformation info) async {
    final uri = Uri.parse(info.uri.path);
    // /detail/123 → RouteSettings(name: '/detail', arguments: '123')
  }
}
```
