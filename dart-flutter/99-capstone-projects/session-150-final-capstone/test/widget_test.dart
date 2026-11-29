import 'package:flutter_test/flutter_test.dart';
import 'package:session150/main.dart';

void main() {
  testWidgets('Final capstone shows congratulations',
      (WidgetTester tester) async {
    await tester.pumpWidget(const FinalCapstoneApp());
    await tester.pumpAndSettle();
    expect(find.textContaining('Congratulations'), findsOneWidget);
    expect(find.textContaining('150 sessions'), findsOneWidget);
  });
}
