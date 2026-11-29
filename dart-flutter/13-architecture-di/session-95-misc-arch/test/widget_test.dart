import 'package:flutter_test/flutter_test.dart';
import 'package:session95/main.dart';

void main() {
  testWidgets('Misc arch smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const MiscArchApp());
    expect(find.byType(MiscArchApp), findsOneWidget);
  });
}
