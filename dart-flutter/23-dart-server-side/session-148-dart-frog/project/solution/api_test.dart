import 'package:test/test.dart';
import 'package:shelf/shelf.dart';
import 'package:session148/api.dart';

void main() {
  test('dart_frog API project test', () async {
    final handler = buildApiHandler();
    final response = await handler(
      Request('GET', Uri.parse('http://localhost/users/7')),
    );
    expect(response.statusCode, 200);
  });
}
