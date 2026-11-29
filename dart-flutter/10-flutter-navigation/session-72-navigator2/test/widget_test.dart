import 'package:flutter_test/flutter_test.dart';
import 'package:session72/main.dart';

void main() {
  testWidgets('Navigator 2.0 smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const Nav2App());
    expect(find.byType(Nav2App), findsOneWidget);
  });
}
