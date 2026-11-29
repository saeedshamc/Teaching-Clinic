import 'package:flutter_test/flutter_test.dart';
import 'package:session89/main.dart';

void main() {
  testWidgets('SM capstone smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const ExpenseApp());
    expect(find.byType(ExpenseApp), findsOneWidget);
  });
}
