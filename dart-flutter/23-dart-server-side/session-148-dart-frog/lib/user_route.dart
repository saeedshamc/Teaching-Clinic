import 'package:dart_frog/dart_frog.dart';

/// معادل `routes/users/<id>.dart` در dart_frog
/// در پروژهٔ واقعی dart_frog این کد در فایل routes/users/<id>.dart قرار می‌گیرد
/// (نام `<id>` در ویندوز مجاز نیست؛ روی Linux/macOS یا WSL کار می‌کند)
Future<Response> userById(RequestContext context) async {
  final id = context.request.params['id'];
  return Response.json(body: {'userId': id, 'name': 'User $id'});
}
