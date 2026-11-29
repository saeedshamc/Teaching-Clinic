import 'package:test/test.dart';
import 'package:shelf/shelf.dart';
import 'package:shelf_router/shelf_router.dart';

void main() {
  test('router returns home', () async {
    final router = Router()
      ..get('/', (Request request) => Response.ok('Home'));
    final response = await router.call(Request('GET', Uri.parse('http://localhost/')));
    expect(response.statusCode, 200);
  });
}
