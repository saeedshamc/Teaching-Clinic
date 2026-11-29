import 'package:flutter_test/flutter_test.dart';
import 'package:session133/main.dart';

void main() {
  testWidgets('Lint demo smoke test',
      (WidgetTester tester) async {
    await tester.pumpWidget(const LintApp());
    expect(find.byType(LintApp), findsOneWidget);
    expect(find.text('Lint Demo'), findsOneWidget);
  });
}
