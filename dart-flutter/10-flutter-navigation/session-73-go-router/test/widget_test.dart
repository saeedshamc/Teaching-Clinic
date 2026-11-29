import 'package:flutter_test/flutter_test.dart';
import 'package:session73/main.dart';

void main() {
  testWidgets('go_router smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const GoRouterApp());
    expect(find.byType(GoRouterApp), findsOneWidget);
  });
}
