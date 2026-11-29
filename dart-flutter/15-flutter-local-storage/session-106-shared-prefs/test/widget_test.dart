import 'package:flutter_test/flutter_test.dart';
import 'package:session106/main.dart';

void main() {
  testWidgets('Shared prefs smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const PrefsApp());
    expect(find.byType(PrefsApp), findsOneWidget);
  });
}
