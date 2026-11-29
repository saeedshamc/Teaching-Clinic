import 'package:flutter_test/flutter_test.dart';
import 'package:session55/main.dart';

void main() {
  testWidgets('Stack and Flex smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const MyApp());
    expect(find.text('Stack & Flex'), findsWidgets);
  });
}
