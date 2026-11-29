import 'package:flutter_test/flutter_test.dart';
import 'package:session77/main.dart';

void main() {
  testWidgets('Explicit anim smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const ExplicitApp());
    expect(find.byType(ExplicitApp), findsOneWidget);
  });
}
