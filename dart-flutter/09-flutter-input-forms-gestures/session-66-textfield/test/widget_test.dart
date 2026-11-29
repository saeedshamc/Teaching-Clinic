import 'package:flutter_test/flutter_test.dart';
import 'package:session66/main.dart';

void main() {
  testWidgets('TextField smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const TextFieldApp());
    expect(find.byType(TextFieldApp), findsOneWidget);
  });
}
