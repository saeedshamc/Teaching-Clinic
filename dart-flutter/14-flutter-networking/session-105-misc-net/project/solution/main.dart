import 'dart:async';
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:web_socket_channel/web_socket_channel.dart';

class ReconnectableSocket {
  final Uri uri;
  WebSocketChannel? _channel;
  final _incoming = StreamController<String>.broadcast();
  final List<String> _queue = [];
  int _attempt = 0;
  bool _disposed = false;

  ReconnectableSocket(this.uri);

  Stream<String> get stream => _incoming.stream;

  void connect() {
    if (_disposed) return;
    try {
      _channel = WebSocketChannel.connect(uri);
      _attempt = 0;
      _channel!.stream.listen(
        (m) => _incoming.add(m),
        onDone: _scheduleReconnect,
        onError: (_) => _scheduleReconnect(),
      );
      // flush queue
      for (final m in _queue) {
        _channel!.sink.add(m);
      }
      _queue.clear();
    } catch (_) {
      _scheduleReconnect();
    }
  }

  void _scheduleReconnect() {
    if (_disposed) return;
    final delay = Duration(seconds: (1 << _attempt).clamp(1, 30));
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

  void dispose() {
    _disposed = true;
    _channel?.sink.close();
    _incoming.close();
  }
}

void main() => runApp(const ChatApp());

class ChatApp extends StatelessWidget {
  const ChatApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.teal, useMaterial3: true),
        home: const ChatPage(),
      );
}

class ChatPage extends StatefulWidget {
  const ChatPage({super.key});
  @override
  State<ChatPage> createState() => _ChatPageState();
}

class _ChatPageState extends State<ChatPage> {
  final _controller = TextEditingController();
  late final ReconnectableSocket _socket = ReconnectableSocket(
      Uri.parse('wss://echo.websocket.org'));
  final List<String> _messages = [];
  String _status = 'در حال اتصال...';
  StreamSubscription<String>? _sub;

  @override
  void initState() {
    super.initState();
    _sub = _socket.stream.listen((m) {
      setState(() {
        _messages.add('echo: $m');
        _status = 'متصل';
      });
    });
    _socket.connect();
  }

  void _send() {
    final text = _controller.text.trim();
    if (text.isEmpty) return;
    _socket.send(jsonEncode({'text': text, 'ts': DateTime.now().toIso8601String()}));
    setState(() {
      _messages.add('شما: $text');
      _controller.clear();
    });
  }

  @override
  void dispose() {
    _sub?.cancel();
    _socket.dispose();
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Chat — $_status'),
        actions: [
          IconButton(
              icon: const Icon(Icons.refresh), onPressed: _socket.connect),
        ],
      ),
      body: Column(
        children: [
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.all(12),
              itemCount: _messages.length,
              itemBuilder: (_, i) => Align(
                alignment: _messages[i].startsWith('شما')
                    ? Alignment.centerLeft
                    : Alignment.centerRight,
                child: Card(
                  color: _messages[i].startsWith('شما')
                      ? Colors.blue.withValues(alpha: 0.1)
                      : Colors.green.withValues(alpha: 0.1),
                  child: Padding(
                    padding: const EdgeInsets.all(10),
                    child: Text(_messages[i]),
                  ),
                ),
              ),
            ),
          ),
          SafeArea(
            child: Padding(
              padding: const EdgeInsets.all(12),
              child: Row(
                children: [
                  Expanded(
                    child: TextField(
                      controller: _controller,
                      decoration: const InputDecoration(
                          hintText: 'پیام...', border: OutlineInputBorder()),
                      onSubmitted: (_) => _send(),
                    ),
                  ),
                  const SizedBox(width: 8),
                  FilledButton(onPressed: _send, child: const Text('Send')),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
