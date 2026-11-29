import 'package:shelf/shelf_io.dart' as io;
import 'api.dart';

Future<void> main() async {
  final server = await io.serve(buildApiHandler(), 'localhost', 8080);
  print('Clinic API at http://${server.address.host}:${server.port}');
}
