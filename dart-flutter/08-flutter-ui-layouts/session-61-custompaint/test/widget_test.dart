import 'package:flutter_test/flutter_test.dart';
import 'package:session61/main.dart';

void main() {
  testWidgets('CustomPaint smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const PaintApp());
    expect(find.text('CustomPaint'), findsWidgets);
  });
}
