import 'package:flutter_test/flutter_test.dart';
import 'package:session68/main.dart';

void main() {
  testWidgets('Gestures smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const GestureApp());
    expect(find.byType(GestureApp), findsOneWidget);
  });
}
