import 'package:flutter_test/flutter_test.dart';
import 'package:session111/main.dart';

void main() {
  testWidgets('Storage capstone smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const JournalApp());
    expect(find.byType(JournalApp), findsOneWidget);
  });
}
