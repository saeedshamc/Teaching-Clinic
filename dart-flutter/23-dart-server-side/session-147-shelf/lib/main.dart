import 'dart:convert';
import 'package:shelf/shelf.dart';
import 'package:shelf/shelf_io.dart' as io;
import 'package:shelf_router/shelf_router.dart';

void main() async {
  final router = Router()
    ..get('/', (Request request) {
      return Response.ok('Welcome to Dart Shelf API');
    })
    ..get('/users', (Request request) {
      return _json([
        {'id': 1, 'name': 'Alice'},
        {'id': 2, 'name': 'Bob'},
      ]);
    })
    ..get('/users/<id>', (Request request, String id) {
      return _json({'id': int.parse(id), 'name': 'User $id'});
    })
    ..post('/users', (Request request) async {
      final body = jsonDecode(await request.readAsString()) as Map<String, dynamic>;
      return _json({'id': 3, 'name': body['name']}, status: 201);
    });

  final handler = const Pipeline()
      .addMiddleware(logRequests())
      .addHandler(router.call);

  final server = await io.serve(handler, 'localhost', 8080);
  print('Serving at http://${server.address.host}:${server.port}');
}

Response _json(Object body, {int status = 200}) {
  return Response(
    status,
    body: jsonEncode(body),
    headers: {'content-type': 'application/json'},
  );
}
