import 'package:flutter_test/flutter_test.dart';
import 'package:session96/main.dart';

void main() {
  testWidgets('Net intro smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const NetIntroApp());
    expect(find.byType(NetIntroApp), findsOneWidget);
    expect(find.text('مفاهیم شبکه'), findsOneWidget);
  });
}
