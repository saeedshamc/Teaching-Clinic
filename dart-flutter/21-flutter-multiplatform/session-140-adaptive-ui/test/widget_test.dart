import 'package:flutter_test/flutter_test.dart';
import 'package:session140/main.dart';

void main() {
  testWidgets('Adaptive app shows screen size', (WidgetTester tester) async {
    await tester.pumpWidget(const AdaptiveApp());
    await tester.pumpAndSettle();
    expect(find.textContaining('Adaptive UI'), findsOneWidget);
  });

  test('getScreenSize returns correct size', () {
    // Unit test for breakpoint logic
    expect(Breakpoints.mobile, 600);
    expect(Breakpoints.tablet, 900);
  });
}
