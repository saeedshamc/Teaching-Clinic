# جلسه ۱۴۷ — Dart روی سرور: shelf

## اهداف یادگیری
- چرا Dart برای server-side
- پکیج `shelf` و middleware
- Routing با `shelf_router`
- JSON و static files
- اجرا و deploy

## پیش‌نیازها
- آشنایی با async/await و Stream (فاز ۳)

## مدت زمان پیشنهادی
۶۰ دقیقه

## محتوای درس

### ۱. چرا Dart روی سرور؟
- کد مشترک با Flutter (models, utils)
- Performance خوب (AOT compile)
- Async-first
- Type-safe

### ۲. ساخت پروژه
```bash
dart create shelf_app
cd shelf_app
dart pub add shelf shelf_router
```

### ۳. Hello World با shelf
```dart
import 'package:shelf/shelf.dart';
import 'package:shelf/shelf_io.dart' as io;

void main() async {
  final handler = const Pipeline()
      .addMiddleware(logRequests())
      .addHandler((Request request) {
        return Response.ok('Hello from Dart!');
      });

  final server = await io.serve(handler, 'localhost', 8080);
  print('Serving at http://${server.address.host}:${server.port}');
}
```

### ۴. Routing با shelf_router
```dart
import 'package:shelf_router/shelf_router.dart';

final router = Router()
  ..get('/', (Request request) => Response.ok('Home'))
  ..get('/users/<id>', (Request request, String id) {
    return Response.ok('User $id');
  })
  ..post('/users', (Request request) async {
    final body = await request.readAsString();
    return Response(201, body: 'Created: $body');
  });
```

### ۵. JSON Response
```dart
Response.json(Object? body) => Response.ok(
  jsonEncode(body),
  headers: {'content-type': 'application/json'},
);
```

### ۶. Middleware
- `logRequests()` — logging
- CORS — برای Flutter web
- Auth — بررسی token

## کد نمونه
`lib/main.dart` یک REST API ساده با shelf_router است.

## خطاهای رایج
- فراموش کردن `await request.readAsString()`
- Content-Type اشتباه برای JSON
- Port conflict

## جمع‌بندی
shelf یک میکروفریم‌ورک کم‌حجم و قدرتمند برای Dart server-side است. جلسه بعد: dart_frog.
