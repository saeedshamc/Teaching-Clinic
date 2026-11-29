# پاسخ تمرین‌های جلسه ۷۳

## آسان
```dart
GoRoute(
  path: '/user/:id',
  builder: (context, state) => UserPage(id: state.pathParameters['id']!),
)
context.go('/user/123');
context.push('/user/123'); // keeps back stack
```

## متوسط
```dart
GoRouter(
  redirect: (context, state) {
    final loggedIn = auth.isLoggedIn;
    if (!loggedIn && state.uri.path != '/login') return '/login';
    return null;
  },
)

ShellRoute(
  builder: (context, state, child) => Scaffold(
    body: child,
    bottomNavigationBar: BottomNav(),
  ),
  routes: [
    GoRoute(path: '/home', ...),
    GoRoute(path: '/profile', ...),
  ],
)
```

## سخت
```dart
GoRoute(
  path: '/shop',
  routes: [
    GoRoute(path: 'cart', builder: ...),
    GoRoute(path: 'checkout', builder: ...),
  ],
)

// Query params
final tab = state.uri.queryParameters['tab'];
context.go('/profile/123?tab=settings');
```
