class Doctor {
  final int id;
  final String name;
  final String specialty;

  const Doctor({required this.id, required this.name, required this.specialty});

  Map<String, dynamic> toJson() => {'id': id, 'name': name, 'specialty': specialty};
}

class Appointment {
  final int id;
  final int doctorId;
  final String patientName;
  final DateTime date;

  Appointment({
    required this.id,
    required this.doctorId,
    required this.patientName,
    required this.date,
  });

  Map<String, dynamic> toJson() => {
        'id': id,
        'doctorId': doctorId,
        'patientName': patientName,
        'date': date.toIso8601String(),
      };
}
