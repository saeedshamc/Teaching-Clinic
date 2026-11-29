# پاسخ تمرین‌های جلسه ۱۰۵

## آسان

### ۱. دکمهٔ قطع
```dart
IconButton(
  icon: const Icon(Icons.stop),
  onPressed: () {
    _channel?.sink.close();
    setState(() => _status = 'قطع شد');
  },
)
```

### ۲. JSON روی WebSocket
```dart
_channel!.sink.add(jsonEncode({'type': 'ping', 'ts': DateTime.now().millisecondsSinceEpoch}));
// در listen:
final decoded = jsonDecode(message as String);
if (decoded['type'] == 'pong') { ... }
```

## متوسط

### ۳. FileUploader
```dart
Future<void> uploadBytes(List<int> bytes, String filename) async {
  final formData = FormData.fromMap({
    'file': MultipartFile.fromBytes(bytes, filename: filename),
    'caption': 'upload',
  });
  final r = await dio.post('/upload', data: formData);
  print(r.data);
}
```

### ۴. download با options
```dart
dio.download(
  url, savePath,
  options: Options(receiveTimeout: const Duration(minutes: 5)),
  deleteOnError: true,
  onReceiveProgress: (r, t) { ... },
);
```

## سخت

### ۵. GraphQL client
```dart
class GraphQLClient {
  final Dio dio;
  final String endpoint;
  GraphQLClient(this.dio, this.endpoint);

  Future<Map<String, dynamic>> query(
      String query, Map<String, dynamic> variables) async {
    final r = await dio.post(endpoint, data: {
      'query': query,
      'variables': variables,
    });
    final data = r.data as Map<String, dynamic>;
    if (data['errors'] != null) {
      throw Exception('GraphQL errors: ${data['errors']}');
    }
    return data['data'] as Map<String, dynamic>;
  }
}
```

### ۶. ReconnectableWebSocket
```dart
class ReconnectableWebSocket {
  WebSocketChannel? _channel;
  final Uri uri;
  int _attempt = 0;
  final List<String> _queue = [];
  void Function(String)? onMessage;

  ReconnectableWebSocket(this.uri);

  void connect() {
    _channel = WebSocketChannel.connect(uri);
    _channel!.stream.listen(
      (m) {
        _attempt = 0;
        onMessage?.call(m);
      },
      onDone: _scheduleReconnect,
      onError: (_) => _scheduleReconnect(),
    );
    // send queued messages
    for (final m in _queue) { _channel!.sink.add(m); }
    _queue.clear();
  }

  void _scheduleReconnect() {
    final delay = Duration(seconds: min(30, 1 << _attempt));
    _attempt++;
    Future.delayed(delay, connect);
  }

  void send(String message) {
    if (_channel != null) {
      _channel!.sink.add(message);
    } else {
      _queue.add(message);
    }
  }
}
```
