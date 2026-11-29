import 'package:flutter_test/flutter_test.dart';
import 'package:session98/main.dart';

void main() {
  testWidgets('HTTP deep smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const HttpDeepApp());
    expect(find.byType(HttpDeepApp), findsOneWidget);
    expect(find.text('http package'), findsOneWidget);
  });
}
