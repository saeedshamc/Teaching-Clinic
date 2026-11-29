# پاسخ تمرین‌های جلسه ۱۴۸

## آسان

### ۱. posts route
```dart
// routes/posts/index.dart
import 'package:dart_frog/dart_frog.dart';

Future<Response> onRequest(RequestContext context) async {
  return Response.json({'posts': []});
}
```

### ۲. posts/<id>
```dart
// routes/posts/<id>.dart
Future<Response> onRequest(RequestContext context) async {
  final id = context.params['id'];
  return Response.json({'postId': id});
}
```

## متوسط

### ۳. Auth middleware
```dart
Handler middleware(Handler handler) {
  return (context) async {
    final token = context.request.headers['authorization'];
    if (token == null) return Response(statusCode: 401);
    return handler(context);
  };
}
```

### ۴. dart_frog dev
```bash
dart_frog dev
# روی http://localhost:8080
```

## سخت

### ۵. Production build
```bash
dart_frog build
# خروجی در build/
```

### ۶. Docker
```dockerfile
FROM dart:stable AS build
WORKDIR /app
COPY . .
RUN dart pub get && dart_frog build

FROM scratch
COPY --from=build /app/build /app
ENTRYPOINT ["/app/dart_frog"]
```
