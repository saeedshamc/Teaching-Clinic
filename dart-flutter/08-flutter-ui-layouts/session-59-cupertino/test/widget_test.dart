import 'package:flutter_test/flutter_test.dart';
import 'package:session59/main.dart';

void main() {
  testWidgets('Cupertino adaptive smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const AdaptiveApp());
    expect(find.text('Adaptive UI'), findsWidgets);
  });
}
