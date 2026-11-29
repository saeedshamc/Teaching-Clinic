import 'package:dart_frog/dart_frog.dart';

Handler middleware(Handler handler) {
  return (context) async {
    final start = DateTime.now();
    final response = await handler(context);
    final elapsed = DateTime.now().difference(start).inMilliseconds;
    print('${context.request.method} ${context.request.uri} -> ${response.statusCode} (${elapsed}ms)');
    return response;
  };
}
