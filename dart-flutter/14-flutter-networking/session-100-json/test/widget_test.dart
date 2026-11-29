import 'package:flutter_test/flutter_test.dart';
import 'package:session100/main.dart';

void main() {
  testWidgets('JSON serialization smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const JsonApp());
    expect(find.byType(JsonApp), findsOneWidget);
  });
}
