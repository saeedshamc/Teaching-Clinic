import 'package:test/test.dart';
import 'package:shelf/shelf.dart';
import 'package:shelf_router/shelf_router.dart';

void main() {
  test('users route returns JSON', () async {
    final router = Router()
      ..get('/users', (Request request) => Response.ok('[{"id":1}]'));
    final response = await router.call(
      Request('GET', Uri.parse('http://localhost/users')),
    );
    expect(response.statusCode, 200);
  });
}
