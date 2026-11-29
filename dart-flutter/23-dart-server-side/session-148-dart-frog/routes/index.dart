import 'package:dart_frog/dart_frog.dart';

Future<Response> onRequest(RequestContext context) async {
  return Response.json(body: {
    'message': 'Hello from dart_frog',
    'method': context.request.method,
  });
}
