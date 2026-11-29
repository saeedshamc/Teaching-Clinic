import 'package:flutter_test/flutter_test.dart';
import 'package:session125/main.dart';

void main() {
  testWidgets('DevTools smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const DevToolsApp());
    expect(find.byType(DevToolsApp), findsOneWidget);
    expect(find.text('Counter'), findsOneWidget);
  });
}
