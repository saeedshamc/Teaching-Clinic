import 'package:flutter_test/flutter_test.dart';
import 'package:session67/main.dart';

void main() {
  testWidgets('Form smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const FormApp());
    expect(find.byType(FormApp), findsOneWidget);
  });
}
