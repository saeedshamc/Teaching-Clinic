import 'dart:convert';
import 'package:test/test.dart';
import 'package:shelf/shelf.dart';
import 'package:session149/api.dart';

void main() {
  test('clinic API project test', () async {
    final response = await buildApiHandler()(
      Request(
        'GET',
        Uri.parse('http://localhost/doctors'),
        headers: {'authorization': 'Bearer clinic-secret-token'},
      ),
    );
    expect(response.statusCode, 200);
    final data = jsonDecode(await response.readAsString()) as List;
    expect(data.isNotEmpty, isTrue);
  });
}
