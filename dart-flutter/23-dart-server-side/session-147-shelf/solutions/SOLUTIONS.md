# پاسخ تمرین‌های جلسه ۱۴۷

## آسان

### ۱. Health endpoint
```dart
..get('/health', (request) => Response.ok('OK'))
```

### ۲. Logging
```dart
final handler = const Pipeline()
    .addMiddleware(logRequests())
    .addHandler(router.call);
```

## متوسط

### ۳. Nested routes
```dart
final users = Router()
  ..get('/', (req) => Response.ok('Users'))
  ..get('/<id>', (req, id) => Response.ok('User $id'));
router.mount('/users/', users.call);
```

### ۴. CORS
```dart
Response cors(Response response) => response.change(
  headers: {'access-control-allow-origin': '*'},
);
final handler = const Pipeline()
    .addMiddleware(logRequests())
    .addHandler((req) => router.call(req).then(cors));
```

## سخت

### ۵. Static files
```dart
import 'package:shelf_static/shelf_static.dart';
final staticHandler = createStaticHandler('web/');
router.all('/<path|.*>', staticHandler);
```

### ۶. WebSocket
```dart
import 'package:shelf_web_socket/shelf_web_socket.dart';
..get('/ws', webSocketHandler((webSocket) {
  webSocket.listen((data) => webSocket.add('Echo: $data'));
}))
```
