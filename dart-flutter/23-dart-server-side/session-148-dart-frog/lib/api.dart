import 'dart:convert';
import 'package:shelf/shelf.dart';
import 'package:shelf_router/shelf_router.dart';

/// معادل shelf برای route های dart_frog — برای اجرا بدون dart_frog CLI
Handler buildApiHandler() {
  final router = Router()
    ..get('/', (Request request) => _json({
          'message': 'Hello from dart_frog',
          'method': request.method,
        }))
    ..get('/users', (Request request) => _json({
          'users': [
            {'id': 1, 'name': 'Alice'},
            {'id': 2, 'name': 'Bob'},
          ],
        }))
    ..get('/users/<id>', (Request request, String id) =>
        _json({'userId': id, 'name': 'User $id'}));

  return const Pipeline()
      .addMiddleware(logRequests())
      .addHandler(router.call);
}

Response _json(Object body, {int status = 200}) {
  return Response(
    status,
    body: jsonEncode(body),
    headers: {'content-type': 'application/json'},
  );
}
