import 'package:flutter/material.dart';
import 'package:web_socket_channel/web_socket_channel.dart';

void main() => runApp(const WebSocketApp());

class WebSocketApp extends StatelessWidget {
  const WebSocketApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.green, useMaterial3: true),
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
  WebSocketChannel? _channel;
  final List<String> _messages = [];
  String _status = 'آماده';

  @override
  void initState() {
    super.initState();
    _connect();
  }

  void _connect() {
    setState(() => _status = 'در حال اتصال...');
    try {
      _channel = WebSocketChannel.connect(
        Uri.parse('wss://echo.websocket.org'),
      );
      _channel!.stream.listen(
        (message) {
          setState(() {
            _messages.add('سرور: $message');
            _status = 'متصل';
          });
        },
        onError: (e) {
          setState(() => _status = 'خطا: $e');
        },
        onDone: () {
          setState(() => _status = 'اتصال بسته شد');
        },
      );
    } catch (e) {
      setState(() => _status = 'خطا در اتصال: $e');
    }
  }

  void _send() {
    final text = _controller.text.trim();
    if (text.isEmpty || _channel == null) return;
    _channel!.sink.add(text);
    setState(() {
      _messages.add('شما: $text');
      _controller.clear();
    });
  }

  @override
  void dispose() {
    _channel?.sink.close();
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('WebSocket Chat — $_status'),
        actions: [
          IconButton(icon: const Icon(Icons.refresh), onPressed: _connect),
        ],
      ),
      body: Column(
        children: [
          Expanded(
            child: _messages.isEmpty
                ? const Center(child: Text('پیامی ارسال کنید'))
                : ListView.builder(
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
                        hintText: 'پیام بنویسید...',
                        border: OutlineInputBorder(),
                      ),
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
