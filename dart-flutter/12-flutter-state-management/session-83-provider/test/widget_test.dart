import 'package:flutter_test/flutter_test.dart';
import 'package:session83/main.dart';

void main() {
  testWidgets('Provider smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const ProviderApp());
    expect(find.byType(ProviderApp), findsOneWidget);
  });
}
