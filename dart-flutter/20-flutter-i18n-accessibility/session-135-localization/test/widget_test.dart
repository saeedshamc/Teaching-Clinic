import 'package:flutter_test/flutter_test.dart';
import 'package:session135/main.dart';

void main() {
  testWidgets('Localization smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const LocalizationApp());
    expect(find.byType(LocalizationApp), findsOneWidget);
    expect(find.text('اپلیکیشن من'), findsOneWidget);
  });
}
