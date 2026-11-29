import 'package:shelf/shelf.dart';

const _validToken = 'clinic-secret-token';

/// Auth middleware ساده — Bearer token بررسی می‌کند
Middleware auth() {
  return (Handler innerHandler) {
    return (Request request) async {
      final auth = request.headers['authorization'];
      if (auth == null || auth != 'Bearer $_validToken') {
        return Response(
          401,
          body: '{"error":"Unauthorized"}',
          headers: {'content-type': 'application/json'},
        );
      }
      return innerHandler(request);
    };
  };
}
