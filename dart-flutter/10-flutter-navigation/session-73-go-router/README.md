# جلسه ۷۳ — go_router

## اهداف یادگیری
- GoRouter setup و route definitions
- Path parameters (/user/:id)
- Query parameters (?tab=settings)
- Named routes (name + path)
- Redirect و guards (auth)
- Nested routes (ShellRoute)
- go() و push() vs go()
- Deep link با go_router

## پیش‌نیازها
- جلسه ۷۲ (Navigator 2.0)

## مدت زمان پیشنهادی
۷۰ دقیقه

## درس

### GoRouter — راه‌اندازی
```dart
final _router = GoRouter(
  routes: [
    GoRoute(path: '/', builder: (context, state) => HomePage()),
    GoRoute(path: '/detail/:id', builder: (context, state) {
      final id = state.pathParameters['id']!;
      return DetailPage(id: id);
    }),
  ],
);

MaterialApp.router(routerConfig: _router)
```

### Navigation
```dart
context.go('/detail/123');       // replace stack
context.push('/detail/123');     // push on stack
context.pushNamed('detail', pathParameters: {'id': '123'});
context.goNamed('home');
```

### Redirect — auth guard
```dart
GoRouter(
  redirect: (context, state) {
    final loggedIn = auth.isLoggedIn;
    if (!loggedIn && state.uri.path != '/login') return '/login';
    return null;
  },
)
```

## کد مهم

`lib/main.dart` — اپ با go_router، nested routes، redirect.

## Legacy note
`Navigator 1.0` هنوز کار می‌کند ولی `go_router` استاندارد مدرن است — URL-based، deep link، web support.

## خطاهای رایج
- `context.go` stack را replace می‌کند؛ برای back button از `context.push` استفاده کنید
- Path parameters با `state.pathParameters` نه `state.params`
- Redirect loop — redirect باید null برگرداند وقتی condition برقرار است

## جمع‌بندی
go_router روی Navigator 2.0 سوار است و استفادهٔ آن را ساده می‌کند.

**جلسهٔ بعد:** Deep Link.
