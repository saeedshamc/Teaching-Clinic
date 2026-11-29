import 'package:test/test.dart';
import 'package:shelf/shelf.dart';
import 'package:session148/api.dart';

void main() {
  test('index route returns JSON', () async {
    final handler = buildApiHandler();
    final response = await handler(
      Request('GET', Uri.parse('http://localhost/')),
    );
    expect(response.statusCode, 200);
    expect(response.headers['content-type'], contains('application/json'));
  });

  test('users route returns list', () async {
    final handler = buildApiHandler();
    final response = await handler(
      Request('GET', Uri.parse('http://localhost/users')),
    );
    expect(response.statusCode, 200);
  });

  test('user by id route works', () async {
    final handler = buildApiHandler();
    final response = await handler(
      Request('GET', Uri.parse('http://localhost/users/42')),
    );
    expect(response.statusCode, 200);
  });
}
