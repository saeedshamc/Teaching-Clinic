import 'package:flutter_test/flutter_test.dart';
import 'package:session139/main.dart';

void main() {
  testWidgets('Desktop app project test', (WidgetTester tester) async {
    await tester.pumpWidget(const DesktopApp());
    await tester.pumpAndSettle();
    expect(find.textContaining('Platform:'), findsOneWidget);
  });
}
