import 'package:flutter_test/flutter_test.dart';
import 'package:session76/main.dart';

void main() {
  testWidgets('Implicit anim smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const ImplicitApp());
    expect(find.byType(ImplicitApp), findsOneWidget);
  });
}
