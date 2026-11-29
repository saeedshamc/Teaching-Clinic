# جلسه ۱۰۵ — شبکه متفرقه: WebSocket، Upload و GraphQL

## اهداف یادگیری
- WebSocket برای ارتباط real-time
- Upload فایل با Dio (`FormData`)
- Download با progress
- مقدمه بر GraphQL و تفاوت آن با REST
- انتخاب پروتکل مناسب برای هر سناریو

## پیش‌نیازها
- جلسه‌های ۹۶–۱۰۴ (کل مباحث شبکه)

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### WebSocket چیست؟
HTTP request/response است — کلاینت می‌پرسد، سرور جواب می‌دهد و بسته می‌شود. WebSocket یک اتصال دائمی دوطرفه است: هم کلاینت می‌تواند بفرستد هم سرور، بدون poll کردن.

کاربردها: چت real-time، نوتیفیکیشن زنده، ترید، collaborative editing.

### web_socket_channel
```dart
import 'package:web_socket_channel/web_socket_channel.dart';

final channel = WebSocketChannel.connect(
  Uri.parse('wss://echo.websocket.org'),
);

// ارسال
channel.sink.add('سلام');

// دریافت
channel.stream.listen((message) {
  print('دریافت شد: $message');
});

// بستن
channel.sink.close();
```

### Echo server برای تست
`wss://echo.websocket.org` هر پیامی که بفرستید برمی‌گرداند — برای تست عالی است.

### Upload فایل با Dio
```dart
final formData = FormData.fromMap({
  'file': await MultipartFile.fromFile('/path/to/image.jpg',
      filename: 'photo.jpg'),
  'caption': 'my photo',
});
final r = await dio.post('/upload', data: formData);
```
`MultipartFile.fromBytes` هم برای فایل در حافظه هست.

### Download با progress
```dart
dio.download(
  'https://example.com/file.zip',
  '/local/path/file.zip',
  onReceiveProgress: (received, total) {
    if (total != -1) {
      final pct = received / total * 100;
      print('${pct.toStringAsFixed(0)}%');
    }
  },
);
```

### GraphQL مقدمه
به‌جای چند endpoint REST، GraphQL یک endpoint (`/graphql`) دارد و کلاینت دقیقاً فیلدهایی که می‌خواهد را query می‌کند:

```graphql
query {
  user(id: 1) {
    name
    posts { title }
  }
}
```
مزایا: over-fetching/under-fetching کم، یک request برای داده‌های مرتبط. عیب: caching پیچیده‌تر، learning curve.

```dart
// GraphQL request با Dio
await dio.post('/graphql', data: {
  'query': 'query { user(id: 1) { name } }',
});
```

### کدام پروتکل؟
| نیاز | پروتکل |
|---|---|
| CRUD ساده | REST + http/dio |
| real-time bidirectional | WebSocket |
| server→client push only | SSE / FCM |
| flexible queries | GraphQL |
| فایل بزرگ | dio.upload/download |

## خطاهای رایج
- باز نگه داشتن WebSocket بدون `sink.close()` → memory leak
- `MultipartFile.fromFile` با path اشتباه → exception
- فرض کردن GraphQL همیشه بهتر از REST است — برای CRUD ساده REST ساده‌تر است
- فراموش کردن `wss://` (secure) به‌جای `ws://` در production

## کد این جلسه
`lib/main.dart` یک WebSocket echo client با UI چت ساده می‌سازد.

## جمع‌بندی
- WebSocket برای real-time دوطرفه
- Dio برای upload/download فایل
- GraphQL برای queryهای انعطاف‌پذیر — ولی REST برای CRUD کافی است

**جلسه بعد:** جلسه ۱۰۶ — شروع مبحث ذخیره‌سازی محلی (shared_preferences).
