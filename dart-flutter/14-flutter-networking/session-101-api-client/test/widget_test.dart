import 'package:flutter_test/flutter_test.dart';
import 'package:session101/main.dart';

void main() {
  testWidgets('API client smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const ApiClientApp());
    expect(find.byType(ApiClientApp), findsOneWidget);
  });
}
