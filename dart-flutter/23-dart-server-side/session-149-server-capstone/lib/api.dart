import 'dart:convert';
import 'package:shelf/shelf.dart';
import 'package:shelf_router/shelf_router.dart';
import 'auth.dart';
import 'models.dart';

final _doctors = [
  const Doctor(id: 1, name: 'Dr. Smith', specialty: 'Cardiology'),
  const Doctor(id: 2, name: 'Dr. Jones', specialty: 'Pediatrics'),
];

final _appointments = <Appointment>[];
int _nextAppointmentId = 1;

Handler buildApiHandler() {
  final router = Router()
    ..get('/doctors', (Request request) => _json(_doctors.map((d) => d.toJson()).toList()))
    ..get('/doctors/<id>', (Request request, String id) {
      final doctor = _doctors.where((d) => d.id == int.tryParse(id)).firstOrNull;
      if (doctor == null) return _json({'error': 'Not found'}, status: 404);
      return _json(doctor.toJson());
    })
    ..get('/appointments', (Request request) =>
        _json(_appointments.map((a) => a.toJson()).toList()))
    ..post('/appointments', (Request request) async {
      try {
        final body = jsonDecode(await request.readAsString()) as Map<String, dynamic>;
        final doctorId = body['doctorId'] as int?;
        final patientName = body['patientName'] as String?;
        final dateStr = body['date'] as String?;
        if (doctorId == null || patientName == null || dateStr == null) {
          return _json({'error': 'Missing fields'}, status: 400);
        }
        if (!_doctors.any((d) => d.id == doctorId)) {
          return _json({'error': 'Doctor not found'}, status: 404);
        }
        final appointment = Appointment(
          id: _nextAppointmentId++,
          doctorId: doctorId,
          patientName: patientName,
          date: DateTime.parse(dateStr),
        );
        _appointments.add(appointment);
        return _json(appointment.toJson(), status: 201);
      } catch (e) {
        return _json({'error': 'Invalid JSON'}, status: 400);
      }
    });

  return const Pipeline()
      .addMiddleware(logRequests())
      .addMiddleware(auth())
      .addHandler(router.call);
}

Response _json(Object body, {int status = 200}) {
  return Response(
    status,
    body: jsonEncode(body),
    headers: {'content-type': 'application/json'},
  );
}
