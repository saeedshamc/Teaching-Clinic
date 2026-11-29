import 'package:flutter_test/flutter_test.dart';
import 'package:session110/main.dart';

void main() {
  testWidgets('Secure storage smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const SecureApp());
    expect(find.byType(SecureApp), findsOneWidget);
  });
}
