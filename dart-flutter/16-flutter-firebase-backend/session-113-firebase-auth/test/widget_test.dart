import 'package:flutter_test/flutter_test.dart';
import 'package:session113/main.dart';

void main() {
  testWidgets('Firebase auth smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const AuthApp());
    expect(find.byType(AuthApp), findsOneWidget);
  });
}
