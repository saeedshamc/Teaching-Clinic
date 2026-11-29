import 'package:flutter_test/flutter_test.dart';
import 'package:session105/main.dart';

void main() {
  testWidgets('WebSocket smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const WebSocketApp());
    expect(find.byType(WebSocketApp), findsOneWidget);
  });
}
