import 'package:flutter_test/flutter_test.dart';
import 'package:session64/main.dart';

void main() {
  testWidgets('Misc UI smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const MiscApp());
    expect(find.text('Misc Widgets'), findsOneWidget);
  });
}
