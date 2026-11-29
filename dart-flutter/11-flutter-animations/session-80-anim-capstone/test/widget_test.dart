import 'package:flutter_test/flutter_test.dart';
import 'package:session80/main.dart';

void main() {
  testWidgets('Anim capstone smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const AnimatedApp());
    expect(find.byType(AnimatedApp), findsOneWidget);
  });
}
