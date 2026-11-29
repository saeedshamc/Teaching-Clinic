import 'package:flutter_test/flutter_test.dart';
import 'package:session126/main.dart';

void main() {
  testWidgets('Performance smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const PerfApp());
    expect(find.byType(PerfApp), findsOneWidget);
    expect(find.text('Performance Demo'), findsOneWidget);
  });
}
