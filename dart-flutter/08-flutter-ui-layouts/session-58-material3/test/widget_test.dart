import 'package:flutter_test/flutter_test.dart';
import 'package:session58/main.dart';

void main() {
  testWidgets('Material3 theming smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const ThemeApp());
    expect(find.text('Material 3'), findsWidgets);
  });
}
