import 'package:shelf/shelf_io.dart' as io;
import 'package:session148/api.dart';

void main() async {
  final server = await io.serve(buildApiHandler(), 'localhost', 8080);
  print('Serving at http://${server.address.host}:${server.port}');
}
