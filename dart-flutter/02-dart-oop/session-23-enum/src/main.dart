// Enum پیشرفته — جلسه ۲۳
// اجرا: dart run src/main.dart

// ---------- enum ساده ----------
enum Color { red, green, blue }

// ---------- enum با فیلد و متد ----------
enum HttpStatus {
  ok(200, 'OK'),
  created(201, 'Created'),
  badRequest(400, 'Bad Request'),
  notFound(404, 'Not Found'),
  error(500, 'Internal Error');

  final int code;
  final String description;
  const HttpStatus(this.code, this.description);
}

// ---------- extension روی enum ----------
extension HttpStatusExt on HttpStatus {
  bool get isSuccess => code >= 200 && code < 300;
  bool get isClientError => code >= 400 && code < 500;
  bool get isServerError => code >= 500;
}

// ---------- enum با complex logic ----------
enum Direction {
  north, south, east, west;

  Direction get opposite {
    switch (this) {
      case Direction.north: return Direction.south;
      case Direction.south: return Direction.north;
      case Direction.east: return Direction.west;
      case Direction.west: return Direction.east;
    }
  }
}

void main() {
  // ---------- values و index ----------
  print('--- Colors ---');
  for (var c in Color.values) {
    print('${c.name}: index=${c.index}');
  }

  // ---------- enum با فیلد ----------
  print('\n--- HTTP Status ---');
  for (var s in HttpStatus.values) {
    print('${s.name}: ${s.code} - ${s.description} | success=${s.isSuccess}');
  }

  // ---------- switch روی enum ----------
  print('\n--- Switch ---');
  var status = HttpStatus.notFound;
  switch (status) {
    case HttpStatus.ok:
      print('Request succeeded');
    case HttpStatus.notFound:
      print('Resource not found');
    case HttpStatus.error:
      print('Server error');
    default:
      print('Other status: ${status.code}');
  }

  // ---------- complex logic ----------
  print('\n--- Directions ---');
  var d = Direction.north;
  print('north opposite: ${d.opposite.name}');
  print('south opposite: ${Direction.south.opposite.name}');
}
