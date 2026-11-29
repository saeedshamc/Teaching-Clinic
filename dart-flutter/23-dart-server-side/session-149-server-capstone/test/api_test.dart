import 'dart:convert';
import 'package:test/test.dart';
import 'package:shelf/shelf.dart';
import 'package:session149/api.dart';

Request _auth(String method, String path, {Object? body}) {
  return Request(
    method,
    Uri.parse('http://localhost$path'),
    headers: {'authorization': 'Bearer clinic-secret-token'},
    body: body != null ? jsonEncode(body) : null,
  );
}

void main() {
  test('GET /doctors returns list', () async {
    final response = await buildApiHandler()(_auth('GET', '/doctors'));
    expect(response.statusCode, 200);
    final data = jsonDecode(await response.readAsString()) as List;
    expect(data.length, 2);
  });

  test('GET /doctors/<id> returns doctor', () async {
    final response = await buildApiHandler()(_auth('GET', '/doctors/1'));
    expect(response.statusCode, 200);
  });

  test('GET /doctors/<id> 404 for missing', () async {
    final response = await buildApiHandler()(_auth('GET', '/doctors/99'));
    expect(response.statusCode, 404);
  });

  test('unauthorized request returns 401', () async {
    final response = await buildApiHandler()(
      Request('GET', Uri.parse('http://localhost/doctors')),
    );
    expect(response.statusCode, 401);
  });

  test('POST /appointments creates appointment', () async {
    final response = await buildApiHandler()(_auth(
      'POST',
      '/appointments',
      body: {
        'doctorId': 1,
        'patientName': 'John Doe',
        'date': '2026-01-15T10:00:00',
      },
    ));
    expect(response.statusCode, 201);
  });

  test('POST /appointments 400 for missing fields', () async {
    final response = await buildApiHandler()(_auth(
      'POST',
      '/appointments',
      body: {'doctorId': 1},
    ));
    expect(response.statusCode, 400);
  });
}
