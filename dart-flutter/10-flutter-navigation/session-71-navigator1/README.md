# جلسه ۷۱ — Navigator 1.0 (Legacy)

## اهداف یادگیری
- Navigator.push و pop
- MaterialPageRoute
- Pass data بین صفحات
- Return data از صفحه
- Named routes (routes: {})
- onGenerateRoute
- Nested navigators
- PopScope (جایگزین WillPopScope)

## پیش‌نیازها
- جلسه‌های ۴۸–۷۰

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### Navigator 1.0 — روش کلاسیک
```dart
// Push
Navigator.push(
  context,
  MaterialPageRoute(builder: (context) => DetailPage(item: item)),
);

// Pop با result
final result = await Navigator.push<String>(
  context,
  MaterialPageRoute(builder: (context) => EditPage()),
);

// Pop
Navigator.pop(context, 'result');
```

### Named Routes
```dart
MaterialApp(
  routes: {
    '/': (context) => HomePage(),
    '/detail': (context) => DetailPage(),
    '/settings': (context) => SettingsPage(),
  },
)
Navigator.pushNamed(context, '/detail');
```

### PopScope — جلوگیری از pop
```dart
PopScope(
  canPop: false,
  onPopInvokedWithResult: (didPop, result) {
    if (didPop) return;
    showDialog(...); // confirm exit
  },
  child: ...,
)
```

## کد مهم

`lib/main.dart` — دموی navigation با push/pop و data passing.

## Legacy note
`Navigator 1.0` هنوز کار می‌کند ولی برای URL-based navigation (deep link, browser back) ضعیف است. `go_router` (جلسه ۷۳) جایگزین مدرن است. `WillPopScope` منسوخ شده → `PopScope`.

## خطاهای رایج
- `Navigator.pop` بدون context معتبر
- Pass object پیچیده بین routes — از arguments یا state management استفاده کنید
- Named routes با arguments نیازمند `onGenerateRoute` است

## جمع‌بندی
Navigator 1.0 برای اپ‌های ساده OK است؛ برای deep link و URL routing از go_router استفاده کنید.

**جلسهٔ بعد:** Navigator 2.0.
