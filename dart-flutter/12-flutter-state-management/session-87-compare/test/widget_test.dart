import 'package:flutter_test/flutter_test.dart';
import 'package:session87/main.dart';

void main() {
  testWidgets('Compare smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const CompareApp());
    expect(find.byType(CompareApp), findsOneWidget);
  });
}
