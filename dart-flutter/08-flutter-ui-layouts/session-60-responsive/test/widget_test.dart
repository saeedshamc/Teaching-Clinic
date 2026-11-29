import 'package:flutter_test/flutter_test.dart';
import 'package:session60/main.dart';

void main() {
  testWidgets('Responsive smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const ResponsiveApp());
    expect(find.text('Responsive'), findsWidgets);
  });
}
