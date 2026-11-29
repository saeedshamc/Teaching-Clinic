# جلسه ۱۴۸ — Dart روی سرور: dart_frog

## اهداف یادگیری
- dart_frog چیست و چه فرقی با shelf دارد
- ساختار file-based routing
- `onRequest` handlers
- Middleware سراسری
- اجرا با `dart_frog dev`

## پیش‌نیازها
- جلسه ۱۴۷ (shelf)

## مدت زمان پیشنهادی
۶۰ دقیقه

## محتوای درس

### ۱. dart_frog چیست؟
- فریم‌ورک opinionated روی shelf
- File-based routing (مثل Next.js)
- Convention over configuration
- مناسب برای REST API و backend

### ۲. نصب و ساخت پروژه
```bash
dart pub global activate dart_frog_cli
mkdir my_api && cd my_api
dart_frog create .
```
ساختار:
```
my_api/
├── routes/
│   ├── index.dart          → GET /
│   ├── users/
│   │   ├── index.dart      → GET /users
│   │   └── <id>.dart       → GET /users/:id
│   └── _middleware.dart    → middleware سراسری
├── pubspec.yaml
└── analysis_options.yaml
```

### ۳. Route Handler
```dart
// routes/index.dart
import 'package:dart_frog/dart_frog.dart';

Future<Response> onRequest(RequestContext context) async {
  return Response.json({'message': 'Hello from dart_frog'});
}
```

### ۴. Dynamic Routes
```dart
// routes/users/<id>.dart
Future<Response> onRequest(RequestContext context) async {
  final id = context.params['id'];
  return Response.json({'userId': id});
}
```
> ⚠️ نام `<id>` در نام فایل روی ویندوز مجاز نیست؛ این handler در `lib/user_route.dart` به‌صورت قابل‌کامپایل آمده است.

### ۵. HTTP Methods
```dart
Future<Response> onRequest(RequestContext context) async {
  switch (context.request.method) {
    case HttpMethod.get: ...
    case HttpMethod.post: ...
  }
}
```

### ۶. Middleware
```dart
// routes/_middleware.dart
import 'package:dart_frog/dart_frog.dart';

Handler middleware(Handler handler) {
  return (context) async {
    print('${context.request.method} ${context.request.uri}');
    return handler(context);
  };
}
```

### ۷. اجرا
```bash
dart_frog dev    # hot reload روی port 8080
dart_frog build  # production build
```

## کد نمونه
پوشهٔ `routes/` نمونه‌ای از file-based routing را نشان می‌دهد. `bin/main.dart` یک سرور shelf معادل برای اجرا بدون CLI ارائه می‌دهد.

## خطاهای رایج
- نام‌گذاری اشتباه فایل route
- فراموش کردن return Response
- Middleware در جای اشتباه

## جمع‌بندی
dart_frog برای backendهای Dart سریع و convention-based عالی است. جلسه بعد: server capstone.
