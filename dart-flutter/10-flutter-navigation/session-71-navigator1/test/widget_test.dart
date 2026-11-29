import 'package:flutter_test/flutter_test.dart';
import 'package:session71/main.dart';

void main() {
  testWidgets('Navigator 1.0 smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const NavApp());
    expect(find.byType(NavApp), findsOneWidget);
  });
}
